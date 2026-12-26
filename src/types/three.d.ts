declare module "three" {
  // Using permissive declarations since @types/three is not installed.
  // Keeping this minimal avoids adding an unnecessary devDependency.
  const THREE: any;
  export = THREE;
}
