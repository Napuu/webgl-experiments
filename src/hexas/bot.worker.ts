import { play } from "./game";
self.onmessage = () => self.postMessage(play());
