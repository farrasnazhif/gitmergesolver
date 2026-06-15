function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

export function generateRepository(branchCount, depFactor = 3, seed = 42) {
  const rand = seededRandom(seed);
  const files = Array.from({ length: 50 }, (_, i) => `file${i}.js`);
  const developers = Array.from({ length: 10 }, (_, i) => `dev${i}`);

  const branches = Array.from({ length: branchCount }, (_, i) => {
    const fileCount = Math.floor(rand() * 5) + 1;
    const modifiedFiles = Array.from({ length: fileCount }, () => files[Math.floor(rand() * files.length)]);
    return {
      name: `branch-${i}`,
      modifiedFiles: [...new Set(modifiedFiles)],
      developer: developers[Math.floor(rand() * developers.length)]
    };
  });

  const dependencies = [];
  for (let i = 1; i < branchCount; i++) {
    const maxDeps = Math.min(depFactor, i);
    const depCount = Math.floor(rand() * maxDeps) + 1;
    for (let d = 0; d < depCount; d++) {
      const target = Math.floor(rand() * i);
      dependencies.push({
        from: `branch-${target}`,
        to: `branch-${i}`,
        overlappingLines: Math.floor(rand() * 20)
      });
    }
  }

  return { branches, dependencies };
}
