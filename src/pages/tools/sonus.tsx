import ToolsLayout from "@/components/tools/tools-layout";
import Sonus from "@/components/tools/sonus";

export default function SonusPage() {
    return (
        <ToolsLayout
            title="Sonus Playground: synthesized UI sounds for React"
            description="Playground for sonus-js. Play the built-in UI sounds, build your own from tone and noise layers, and copy the TypeScript code. No audio files and no dependencies."
        >
            <Sonus />
        </ToolsLayout>
    );
}
