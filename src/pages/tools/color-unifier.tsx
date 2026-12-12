import ToolsLayout from "@/components/tools/tools-layout";
import ColorUnifier from "@/components/tools/color-unifier";

export default function ColorUnifierPage() {
    return (
        <ToolsLayout
            title="Color Unifier: merge similar colors in an image"
            description="Free browser tool that merges the similar shades of an image into one color. Reduce the palette, recolor each group and download the result. The image stays on your device."
        >
            <ColorUnifier />
        </ToolsLayout>
    );
}
