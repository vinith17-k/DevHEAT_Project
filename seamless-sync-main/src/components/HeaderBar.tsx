import StatusPill from "./StatusPill";

type ConnectionStatus = "online" | "offline" | "syncing";

interface HeaderBarProps {
  status: ConnectionStatus;
  documentName: string;
}

const HeaderBar = ({ status, documentName }: HeaderBarProps) => {
  return (
    <header className="flex items-center justify-between py-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Welcome back 👋
        </h1>
        <p className="text-muted-foreground mt-1">
          Working on <span className="font-medium text-foreground">{documentName}</span>
        </p>
      </div>
      <StatusPill status={status} />
    </header>
  );
};

export default HeaderBar;
