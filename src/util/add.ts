export default function add<T extends number>(a: T, b: NoInfer<T | number>): T {
  return (a + b) as T;
}
