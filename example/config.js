const tutorial = {
  stage: { width: 1280, height: 720 },
  capture: { width: 1280, height: 720 },
  accent: '#087d70',
  showStepCards: false,
  shots: [
    {
      screen: 'assets/01-all.png',
      duration: 4,
      label: '打开状态筛选',
      focus: { rect: [976, 132, 188, 52], from: .72, to: 4 },
      cursor: { from: [885, 254], to: [1072, 158], arrive: 2.15, clickAt: 3.75 },
    },
    {
      screen: 'assets/02-menu.png',
      duration: 4,
      label: '选择待跟进',
      focus: { rect: [977, 232, 183, 35], from: .8, to: 4 },
      cursor: { from: [1072, 158], to: [1053, 248], arrive: 2.1, clickAt: 3.75 },
    },
    {
      screen: 'assets/03-filtered.png',
      duration: 4,
      label: '确认只显示待跟进',
      focus: { rect: [268, 259, 896, 76], from: .65, to: 3.85 },
    },
  ],
};
