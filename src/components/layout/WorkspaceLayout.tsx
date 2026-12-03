import type { ReactNode } from "react";
import { motion } from "motion/react";
interface Props {
    controls: ReactNode;
    visualization: ReactNode;
}
export default function WorkspaceLayout({ controls, visualization }: Props) {
    return (
        <motion.div className="workspace workspace-upgraded" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.42, delay: 0.08 }}>
            <aside className="workspace-controls">{controls}</aside>
            {visualization}
        </motion.div>
    );
}
