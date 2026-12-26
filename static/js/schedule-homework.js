function setupHomeworkRanges(timeline) {
  const table = timeline.closest("table");
  const cell = timeline.parentElement;
  const rows = Array.from(table.querySelectorAll("tr[data-date]"), (element) => ({
    element,
    date: Date.parse(element.dataset.date),
  }));
  const assignments = Array.from(timeline.children, (element) => ({
    element,
    release: Date.parse(element.dataset.release),
    due: Date.parse(element.dataset.due),
  }));

  if (rows.length === 0) return;

  function layout() {
    const originY = cell.getBoundingClientRect().top + cell.clientTop;

    const positions = rows.map(({ element, date }) => {
      const row = element.getBoundingClientRect();
      return { date, top: row.top - originY, height: row.height };
    });

    for (const assignment of assignments) {
      const { element, release, due } = assignment;
      // Include only full schedule rows dated within the homework window.
      const covered = positions.filter(({ date }) => date >= release && date <= due);
      element.hidden = covered.length === 0;
      if (element.hidden) continue;

      const first = covered[0];
      const last = covered.at(-1);
      const inset = 1;
      const start = first.top + inset;
      const end = last.top + last.height - inset;
      const sharedStart = covered.findLast(({ date }) =>
        assignments.some((other) => other.release < release && date <= other.due),
      );
      const sharedEnd = covered.find(({ date }) =>
        assignments.some((other) => other.release > release && date >= other.release && date <= other.due),
      );
      assignment.sharedStart = sharedStart ? sharedStart.top + sharedStart.height - start : 0;
      assignment.sharedEnd = sharedEnd ? end - sharedEnd.top : 0;
      element.style.top = `${start}px`;
      element.style.height = `${end - start}px`;
      element.style.setProperty("--shared-start", `${assignment.sharedStart}px`);
      element.style.setProperty("--shared-end", `${assignment.sharedEnd}px`);
      element.classList.toggle("has-shared-rows", Boolean(sharedStart || sharedEnd));
    }
    timeline.hidden = false;
  }

  let hovered;
  function showHoveredRange(element) {
    if (hovered === element) return;
    hovered?.classList.remove("is-hovered");
    hovered = element;
    hovered?.classList.add("is-hovered");
  }

  table.addEventListener("pointermove", (event) => {
    if (!event.target.closest(".schedule-homework-cell")) {
      showHoveredRange();
      return;
    }

    // Hit-test the bars without intercepting the date row's native hover.
    const assignment = assignments.find(({ element, sharedStart, sharedEnd }) => {
      if (element.hidden) return false;
      const bounds = element.getBoundingClientRect();
      const { clientX, clientY } = event;
      if (clientX < bounds.left || clientX > bounds.right ||
          clientY < bounds.top || clientY > bounds.bottom) return false;

      const middle = bounds.left + bounds.width / 2;
      if (clientY < bounds.top + sharedStart) return clientX >= middle;
      if (clientY > bounds.bottom - sharedEnd) return clientX < middle;
      return true;
    });
    showHoveredRange(assignment?.element);
  });
  table.addEventListener("pointerleave", () => showHoveredRange());

  layout();
  const observer = new ResizeObserver(layout);
  observer.observe(table);
  for (const { element } of rows) observer.observe(element);
}

document.querySelectorAll(".schedule-homework-ranges").forEach(setupHomeworkRanges);
