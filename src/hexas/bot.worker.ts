import { play } from "./game";

let match = 0;
self.onmessage = () => self.postMessage(play(match++));
