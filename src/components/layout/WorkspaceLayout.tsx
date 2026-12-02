import type { ReactNode } from "react";
interface Props {
    controls: ReactNode;
    visualization: ReactNode;
}
export default function WorkspaceLayout({ controls, visualization }: Props) {
    return (
        <div className="workspace workspace-upgraded">
            <aside className="workspace-controls">{controls}</aside>
            {visualization}
        </div>
    );
}
