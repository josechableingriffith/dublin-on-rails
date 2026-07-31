import { Blossom } from "@blossom-carousel/core";
import "@blossom-carousel/core/style.css";


function Sliders() {
    const element = document.querySelector("#my-carousel-element");

    if (element) {
    const blossom = Blossom(element);
    blossom.init();
    }

    return (
        <div class="grid auto-cols-[200px] grid-flow-col gap-4">
            <div class="w-full aspect-3/4">s</div>
            <div class="w-full aspect-3/4">s</div>
            <div class="w-full aspect-3/4">s</div>
            ...
        </div>
    );
}

export default Sliders;
