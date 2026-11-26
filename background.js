browser.commands.onCommand.addListener(async (command) => {
  if (command !== "prev-tab" && command !== "next-tab") return;

  // hidden: false evita saltar a pestañas ocultas de otros Workspaces de Zen
  const tabs = await browser.tabs.query({
    currentWindow: true,
    hidden: false
  });

  if (tabs.length <= 1) return;

  // Orden visual de arriba hacia abajo
  tabs.sort((a, b) => a.index - b.index);

  const activeIndex = tabs.findIndex((tab) => tab.active);
  if (activeIndex === -1) return;

  const step = command === "next-tab" ? 1 : -1;
  const targetIndex = (activeIndex + step + tabs.length) % tabs.length;

  await browser.tabs.update(tabs[targetIndex].id, { active: true });
});