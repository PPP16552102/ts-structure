import { Vector } from "./vector";

const vec = new Vector<number>(50);

console.log("vec", vec);

for (const ele of vec) {
  console.log("ele -> ", ele);
}
