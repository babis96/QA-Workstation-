const WARNING = 'προειδοποίηση';

export function findingEvidence(report) {
  const messages = new Set(), warnings = new Set();
  const add = (set, value) => { if (typeof value === 'string' && value.trim()) set.add(value); };
  const annotations = list => {
    for (const note of list ?? []) if (note.type === WARNING) add(warnings, note.description);
  };
  function visit(suite) {
    for (const spec of suite.specs ?? []) for (const test of spec.tests ?? []) {
      annotations(test.annotations);
      for (const result of test.results ?? []) {
        annotations(result.annotations);
        for (const error of result.errors ?? []) add(messages, error.message);
        add(messages, result.error?.message);
      }
    }
    for (const child of suite.suites ?? []) visit(child);
  }
  for (const suite of report.suites ?? []) visit(suite);
  return { text: [...messages, ...warnings].join('\n'), warned: warnings.size > 0 };
}
