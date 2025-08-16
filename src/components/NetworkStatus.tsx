import useNetworkStatus from "../hooks/useNetworkStatus";

export default function NetworkStatus() {
  const network = useNetworkStatus() || { online: true };

  return (
    <div className="text-sm my-2">
      {!network.online && (
        <p className="text-red-500">Offline</p>
      )}
      {network.online && <p className="text-green-500">Online</p>}
    </div>
  );
}
