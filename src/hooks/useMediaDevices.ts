import { useCallback, useEffect, useRef, useState } from 'react';

export type MediaPermissionState =
  | 'idle'
  | 'requesting'
  | 'granted'
  | 'denied'
  | 'unsupported';

interface UseMediaDevicesResult {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  permissionState: MediaPermissionState;
  errorMessage: string | null;
  cameraEnabled: boolean;
  micEnabled: boolean;
  hasStream: boolean;
  requestMediaAccess: () => Promise<void>;
  toggleCamera: () => void;
  toggleMic: () => void;
  stopAllTracks: () => void;
}

export function useMediaDevices(): UseMediaDevicesResult {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [permissionState, setPermissionState] = useState<MediaPermissionState>(() =>
    typeof navigator !== 'undefined' &&
    typeof navigator.mediaDevices?.getUserMedia === 'function'
      ? 'idle'
      : 'unsupported',
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [cameraEnabled, setCameraEnabled] = useState<boolean>(false);
  const [micEnabled, setMicEnabled] = useState<boolean>(false);
  const [hasStream, setHasStream] = useState<boolean>(false);

  const stopAllTracks = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraEnabled(false);
    setMicEnabled(false);
    setHasStream(false);
  }, []);

  const attachStreamToVideo = useCallback((stream: MediaStream) => {
    if (videoRef.current) {
      videoRef.current.srcObject = stream;
    }
  }, []);

  const requestMediaAccess = useCallback(async () => {
    if (
      typeof navigator === 'undefined' ||
      typeof navigator.mediaDevices?.getUserMedia !== 'function'
    ) {
      setPermissionState('unsupported');
      setErrorMessage(
        'Camera and microphone APIs are not supported in this browser environment.',
      );
      return;
    }

    setPermissionState('requesting');
    setErrorMessage(null);

    try {
      stopAllTracks();
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: true,
      });

      streamRef.current = stream;
      attachStreamToVideo(stream);

      const videoTracks = stream.getVideoTracks();
      const audioTracks = stream.getAudioTracks();

      setCameraEnabled(videoTracks.some((t) => t.enabled));
      setMicEnabled(audioTracks.some((t) => t.enabled));
      setHasStream(true);
      setPermissionState('granted');
    } catch (err) {
      const domErr = err as DOMException | undefined;
      if (
        domErr?.name === 'NotAllowedError' ||
        domErr?.name === 'PermissionDeniedError'
      ) {
        setPermissionState('denied');
        setErrorMessage(
          'Camera or microphone permission was denied. Enable media permissions in your browser site settings and try again.',
        );
      } else if (domErr?.name === 'NotFoundError') {
        setPermissionState('denied');
        setErrorMessage(
          'No camera or microphone hardware was detected on this device.',
        );
      } else {
        setPermissionState('denied');
        setErrorMessage(
          'Unable to access camera and microphone. Check browser permissions or device availability.',
        );
      }
      setHasStream(false);
      setCameraEnabled(false);
      setMicEnabled(false);
    }
  }, [attachStreamToVideo, stopAllTracks]);

  const toggleCamera = useCallback(() => {
    if (!streamRef.current) {
      void requestMediaAccess();
      return;
    }
    const videoTracks = streamRef.current.getVideoTracks();
    if (videoTracks.length === 0) return;
    const next = !cameraEnabled;
    videoTracks.forEach((t) => {
      t.enabled = next;
    });
    setCameraEnabled(next);
  }, [cameraEnabled, requestMediaAccess]);

  const toggleMic = useCallback(() => {
    if (!streamRef.current) {
      void requestMediaAccess();
      return;
    }
    const audioTracks = streamRef.current.getAudioTracks();
    if (audioTracks.length === 0) return;
    const next = !micEnabled;
    audioTracks.forEach((t) => {
      t.enabled = next;
    });
    setMicEnabled(next);
  }, [micEnabled, requestMediaAccess]);

  useEffect(() => {
    return () => {
      stopAllTracks();
    };
  }, [stopAllTracks]);

  return {
    videoRef,
    permissionState,
    errorMessage,
    cameraEnabled,
    micEnabled,
    hasStream,
    requestMediaAccess,
    toggleCamera,
    toggleMic,
    stopAllTracks,
  };
}
