const views = Array.from(document.querySelectorAll(".view"));
const flowSteps = Array.from(document.querySelectorAll("[data-flow-step]"));
const pageTitle = document.querySelector("#pageTitle");
const eyebrow = document.querySelector("#eyebrow");
const pageSubtitle = document.querySelector("#pageSubtitle");
const toast = document.querySelector("#toast");
const flowNote = document.querySelector("#flowNote");
const polishModal = document.querySelector("#polishModal");
const creditsDrawer = document.querySelector("#creditsDrawer");
const exportButton = document.querySelector("#exportButton");
const sidebar = document.querySelector("#sidebar");
const xyTooltip = document.querySelector("#xyTooltip");
const propX = document.querySelector("#propX");
const propY = document.querySelector("#propY");
const propW = document.querySelector("#propW");
const propH = document.querySelector("#propH");
const measureGuideX = document.querySelector("#measureGuideX");
const measureGuideY = document.querySelector("#measureGuideY");
const measureTop = document.querySelector("#measureTop");
const measureLeft = document.querySelector("#measureLeft");
const measureWidth = document.querySelector("#measureWidth");
const measureHeight = document.querySelector("#measureHeight");
const rulerSelectionX = document.querySelector("#rulerSelectionX");
const rulerSelectionY = document.querySelector("#rulerSelectionY");
const sizePresetTag = document.querySelector("#sizePresetTag");
const sizePresetSelect = document.querySelector("#sizePresetSelect");
const sizeWidth = document.querySelector("#sizeWidth");
const sizeHeight = document.querySelector("#sizeHeight");
const sizeHint = document.querySelector("#sizeHint");
const propertyTitle = document.querySelector("#propertyTitle");
const propertyType = document.querySelector("#propertyType");
const propertyWarn = document.querySelector("#propertyWarn span");
const propertyPass = document.querySelector("#propertyPass");
const textFields = document.querySelector("#textFields");
const textContentField = document.querySelector("#textContentField");
const textContentInput = document.querySelector("#textContentInput");
const textFontSize = document.querySelector("#textFontSize");
const textWeight = document.querySelector("#textWeight");
const priceFields = document.querySelector("#priceFields");
const buttonFields = document.querySelector("#buttonFields");
const priceValueInput = document.querySelector("#priceValueInput");
const campaignValueInput = document.querySelector("#campaignValueInput");
const buttonRadius = document.querySelector("#buttonRadius");
const buttonPadding = document.querySelector("#buttonPadding");
const buttonTextInput = document.querySelector("#buttonTextInput");
const assistTitle = document.querySelector("#assistTitle");
const assistFieldLabel = document.querySelector("#assistFieldLabel");
const assistPrompt = document.querySelector("#assistPrompt");
const assistMetaTitle = document.querySelector("#assistMetaTitle");
const assistMetaText = document.querySelector("#assistMetaText");
const assistAction = document.querySelector("#assistAction");
const anchorDetectedText = document.querySelector("#anchorDetectedText");
const assistModelSelect = document.querySelector("#assistModelSelect");
const exportNaming = document.querySelector("#exportNaming");

const productionFlow = ["task", "planning", "generate", "results", "editor", "export"];
const flowNotes = {
  overview: "当前在工作台，开始后将按顺序进入生产流程。",
  task: "第 1 步：先补齐商品资料和素材，不从尺寸直接开始生成。",
  planning: "第 2 步：确认 ContentOutline，再决定长图、图集、海报或切片。",
  generate: "第 3 步：在内容结构约束下选择模型、原创度和主体优先提示词。",
  results: "第 4 步：筛选候选图，只保留进入编辑器的方案。",
  editor: "第 5 步：在专业编辑器中做图层、锚点、备注和可回退修改。",
  export: "第 6 步：检查安全区、文字、原创度和平台尺寸后批量导出。",
  assets: "团队资源区：模板和资产可被当前流程复用，不打断生产顺序。",
  team: "团队审阅区：备注和评分回流到当前项目，不替代主流程。",
  mvp: "产品判断区：这里记录上线前需要补齐的业务边界。"
};

const formatProfiles = {
  "小红书图集": {
    display: "小红书图集",
    targetLabel: "小红书 / 小红书图集",
    kicker: "LOW OIL COOKING",
    title: "少油也能炸出酥脆感",
    body: "5L 可视空气炸锅，工作日晚餐更快一点",
    cta: "立即入手",
    feedMeta: "厨房好物 · 低油晚餐 · 618 新品",
    block1: ["封面钩子", "“不用油也能炸出酥脆感？” 商品占比 62%，标题 12 字以内。", "强封面"],
    block2: ["痛点场景", "小厨房油烟、清洁麻烦、外卖频率高，用场景图降低理解成本。", "中密度"],
    block3: ["核心卖点", "5L 容量、可视窗口、低油烹饪。保留商品主体一致性。", "需拆分"],
    block4: ["证明与收口", "清洁步骤、用户评价、618 活动 CTA，控制文案密度。", "低密度"],
    previewTitle: "平台预览",
    previewText: "模拟图集封面、内容流和裁切风险，优先检查封面安全区。",
    resultSuffix: "候选图已基于图集封面策略生成，可直接进入分页编辑。"
  },
  "电商长图": {
    display: "电商长图",
    targetLabel: "天猫 / 电商长图",
    kicker: "LONGFORM PRODUCT STORY",
    title: "一张长图讲清容量与清洁力",
    body: "按模块生成，不一次性生成整张长图，便于局部重排和重生成。",
    cta: "查看长图模块",
    feedMeta: "长图模块 · 卖点拆解 · 平台详情页",
    block1: ["开场头图", "突出商品主体和价格利益点，适合详情页首屏引导。", "强开场"],
    block2: ["场景卖点", "用 2 个模块分别承接低油和可视窗口，降低连续高密度风险。", "中密度"],
    block3: ["参数证明", "容量、温度、内胆、清洁方式拆成独立信息块。", "建议分栏"],
    block4: ["收尾转化", "活动信息、购买理由和 CTA 组合成低密度收口模块。", "低密度"],
    previewTitle: "长图预览",
    previewText: "模拟详情页切片和首屏安全区，检查每个模块的信息疏密。",
    resultSuffix: "候选图已按长图模块逻辑生成，适合进入模块级编辑。"
  },
  "商品海报": {
    display: "商品海报",
    targetLabel: "京东 / 商品海报",
    kicker: "POSTER KEY VISUAL",
    title: "把单张海报做成可上架主视觉",
    body: "聚焦商品主体、利益点和活动信息，用单屏表达完成转化。",
    cta: "导出主视觉",
    feedMeta: "主图海报 · 活动利益点 · 单屏表达",
    block1: ["主视觉", "商品主体占比提升到 68%，保留标题和价格的单屏冲击力。", "单屏重点"],
    block2: ["卖点补充", "只保留 2 到 3 个短卖点，不延展成长图节奏。", "低密度"],
    block3: ["品牌信息", "Logo、CTA、活动信息靠近底部安全区，避免遮挡主体。", "需校对"],
    block4: ["导出适配", "同步推演京东、淘宝和抖音封面尺寸，避免直接缩放。", "适配中"],
    previewTitle: "海报预览",
    previewText: "模拟主图卡片和信息流封面，检查标题、价格和安全区是否清晰。",
    resultSuffix: "候选图已按单屏海报路径生成，适合直接进入画板微调。"
  },
  "详情页切片": {
    display: "详情页切片",
    targetLabel: "淘宝 / 详情页切片",
    kicker: "DETAIL PAGE SLICE",
    title: "按内容模块切成可交付的详情页切片",
    body: "基于统一大纲重算模块布局和文案密度，不直接缩放海报。",
    cta: "查看切片",
    feedMeta: "详情切片 · 安全区 · 模块导出",
    block1: ["切片总览", "先定义头图、参数、场景和收口模块，再生成切片。", "切片起点"],
    block2: ["参数切片", "每张切片只承接一个重点，保持信息单元独立。", "中密度"],
    block3: ["场景切片", "避免背景和排版风格与参考图过于接近，提升原创风险控制。", "建议原创化"],
    block4: ["导出切片", "按平台宽度和命名规则批量输出，确保 ZIP 不缺文件。", "待导出"],
    previewTitle: "切片预览",
    previewText: "模拟详情页模块切片和批量导出结果，优先检查尺寸一致性。",
    resultSuffix: "候选图已按详情页切片逻辑组织，可进入模块和切片编辑。"
  }
};

const platformProfiles = {
  "小红书": {
    previewTitle: "小红书预览",
    previewText: "模拟封面、列表卡片和翻页裁切风险，优先看标题安全区。",
    fileCount: 21,
    naming: "小红书_项目_页码",
    meta: "图集 7 页 · 1080×1440"
  },
  "天猫": {
    previewTitle: "天猫预览",
    previewText: "模拟详情长图与主图卡片，检查长图切片顺序和宽度。",
    fileCount: 15,
    naming: "天猫_项目_模块",
    meta: "长图切片 · 750 宽"
  },
  "京东": {
    previewTitle: "京东预览",
    previewText: "模拟主图和详情页场景，检查品牌色和价格标签是否过密。",
    fileCount: 12,
    naming: "京东_项目_版本",
    meta: "主图 + 详情页模块"
  },
  "抖音": {
    previewTitle: "抖音预览",
    previewText: "模拟信息流封面裁切，重点检查标题和商品主体居中。",
    fileCount: 9,
    naming: "抖音_项目_封面",
    meta: "信息流封面"
  },
  "快手": {
    previewTitle: "快手预览",
    previewText: "模拟直播封面和推荐位，重点检查标题清晰度和安全区。",
    fileCount: 8,
    naming: "快手_项目_封面",
    meta: "直播封面"
  }
};

const state = {
  view: "overview",
  productTitle: "LINGO 空气炸锅 5L 智能可视款",
  platform: "小红书",
  format: "小红书图集",
  prompt: document.querySelector("#promptText")?.value || "",
  price: "499",
  campaign: "618 限时立减",
  selectedModel: "OpenAI Images",
  selectedCost: 10,
  selectedPlatformPreview: "小红书",
  selectedExportFormat: "PNG",
  selectedCandidate: {
    title: "方案 A · 清爽厨房",
    score: "86",
    model: "OpenAI Images",
    consistency: "94 / 100",
    readability: "88 / 100",
    risk: "低"
  },
  selectedLayer: "价格标签"
};

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
}

function updateSizePreset(value) {
  const presets = {
    "小红书图集 1080×1440": { tag: "1080×1440", width: "1080", height: "1440", hint: "当前按照小红书图集比例输出，后续可继续重算布局。" },
    "商品海报 1080×1350": { tag: "1080×1350", width: "1080", height: "1350", hint: "当前按照单屏海报比例输出，适合主视觉和信息流封面。" },
    "电商长图 1242×1660": { tag: "1242×1660", width: "1242", height: "1660", hint: "当前按照长图模块预设输出，系统会保留纵向叙事节奏。" },
    "详情页切片 750×1200": { tag: "750×1200", width: "750", height: "1200", hint: "当前按照详情页切片宽度输出，适合后续模块化导出。" },
    "自定义尺寸": { tag: "自定义", width: sizeWidth?.value || "1080", height: sizeHeight?.value || "1440", hint: "已切换为自定义尺寸，生成前请确认平台安全区和裁切风险。" }
  };

  const preset = presets[value] || presets["小红书图集 1080×1440"];
  if (sizePresetTag) sizePresetTag.textContent = preset.tag;
  if (sizeWidth) sizeWidth.value = preset.width;
  if (sizeHeight) sizeHeight.value = preset.height;
  if (sizeHint) sizeHint.textContent = preset.hint;
}

function showEditorPanel(type) {
  [textFields, textContentField, priceFields, buttonFields].forEach((node) => {
    node?.classList.remove("is-active");
  });

  if (type === "text") {
    textFields?.classList.add("is-active");
    textContentField?.classList.add("is-active");
  }

  if (type === "price") {
    priceFields?.classList.add("is-active");
  }

  if (type === "button") {
    buttonFields?.classList.add("is-active");
  }
}

function updateEditorInspector(layerName) {
  const inspector = {
    "商品主体": {
      title: "图片属性",
      type: "图片",
      panel: "image",
      warn: "商品主体边缘与价格标签距离偏近",
      pass: "商品主体清晰度通过",
      assistTitle: "图片 AI 调整",
      assistFieldLabel: "图片调整提示词",
      assistPrompt: "增强商品高光和边缘层次，保持主体比例不变，不要改动文案区域。",
      assistMetaTitle: "AI 可调整",
      assistMetaText: "商品主体 · 光影 / 清晰度 / 边缘层次",
      assistAction: "确认并调整图片",
      anchorDetected: "商品主体 · 主视觉承载区 · 画面下半部中心"
    },
    "主标题": {
      title: "文字属性",
      type: "文字",
      panel: "text",
      warn: "标题换行仍略长，建议压缩到两行内",
      pass: "标题对比度通过",
      assistTitle: "文字编辑",
      assistFieldLabel: "文字优化建议",
      assistPrompt: "精简标题字数，保持长图叙事感和容量、清洁力两个重点。",
      assistMetaTitle: "文字范围",
      assistMetaText: "主标题 · 文案 / 字号 / 字重 / 换行",
      assistAction: "应用文字调整",
      anchorDetected: "主标题 · 长图标题区 · 左上主信息层"
    },
    "价格标签": {
      title: "价格标签属性",
      type: "价格",
      panel: "price",
      warn: "价格标签接近裁切区",
      pass: "价格可读性通过",
      assistTitle: "锚点 AI 修改",
      assistFieldLabel: "局部提示词",
      assistPrompt: "让价格更醒目，但不要遮挡商品主体，保持小红书清爽风格。",
      assistMetaTitle: "影响范围",
      assistMetaText: "锚点 A2 · 价格标签图层 · 不影响背景和商品主体",
      assistAction: "确认并局部修改",
      anchorDetected: "价格标签 · 促销信息区 · 靠近商品主体右下方"
    },
    "CTA 按钮": {
      title: "按钮属性",
      type: "按钮",
      panel: "button",
      warn: "按钮距离底部安全区偏近",
      pass: "按钮点击语义清晰",
      assistTitle: "按钮调整",
      assistFieldLabel: "按钮优化建议",
      assistPrompt: "增强按钮对比度和可点击感，保持克制，不要抢过主标题。",
      assistMetaTitle: "调整范围",
      assistMetaText: "CTA 按钮 · 文案 / 圆角 / 内边距 / 底色",
      assistAction: "应用按钮调整",
      anchorDetected: "CTA 按钮 · 转化操作区 · 画面左下角"
    }
  };

  const config = inspector[layerName] || inspector["价格标签"];
  propertyTitle.textContent = config.title;
  propertyType.textContent = config.type;
  propertyWarn.textContent = config.warn;
  propertyPass.textContent = config.pass;
  assistTitle.textContent = config.assistTitle;
  assistFieldLabel.textContent = config.assistFieldLabel;
  assistPrompt.value = config.assistPrompt;
  assistMetaTitle.textContent = config.assistMetaTitle;
  assistMetaText.textContent = config.assistMetaText;
  assistAction.textContent = config.assistAction;
  if (anchorDetectedText) anchorDetectedText.textContent = config.anchorDetected;
  showEditorPanel(config.panel);

  if (layerName === "主标题") {
    textContentInput.value = document.querySelector("#editorPosterTitle")?.textContent || "";
    textFontSize.value = "56";
    textWeight.value = "700";
  }

  if (layerName === "价格标签") {
    priceValueInput.value = state.price;
    campaignValueInput.value = state.campaign;
    if (assistModelSelect) assistModelSelect.value = "OpenAI Images";
  }

  if (layerName === "CTA 按钮") {
    buttonTextInput.value = document.querySelector("#editorCta")?.textContent || "立即入手";
    buttonRadius.value = "8";
    buttonPadding.value = "22";
    if (assistModelSelect) assistModelSelect.value = "Seedream";
  }

  if (layerName === "商品主体") {
    if (assistModelSelect) assistModelSelect.value = "Google Imagen";
  }

  if (layerName === "主标题") {
    if (assistModelSelect) assistModelSelect.value = "OpenAI Images";
  }
}

function updateEditorMeasurement(layerName) {
  const targets = {
    "商品主体": { x: 510, y: 390, w: 190, h: 150, guideX: 290, guideY: 318 },
    "主标题": { x: 388, y: 148, w: 255, h: 92, guideX: 104, guideY: 76 },
    "价格标签": { x: 612, y: 408, w: 156, h: 74, guideX: 312, guideY: 336 },
    "CTA 按钮": { x: 388, y: 548, w: 110, h: 44, guideX: 104, guideY: 474 }
  };

  const metric = targets[layerName] || targets["价格标签"];
  state.selectedLayer = layerName;

  document.querySelectorAll(".editor-target").forEach((target) => {
    const selected = target.dataset.layerTarget === layerName;
    target.classList.toggle("selected", selected);
    if (target.classList.contains("price-badge")) {
      target.classList.toggle("selected", selected);
    }
  });

  if (xyTooltip) {
    xyTooltip.textContent = `X ${metric.x} · Y ${metric.y} · W ${metric.w} · H ${metric.h}`;
    xyTooltip.style.left = `${metric.guideX + 156}px`;
    xyTooltip.style.top = `${Math.max(16, metric.guideY - 26)}px`;
    xyTooltip.style.right = "auto";
  }

  if (propX) propX.value = metric.x;
  if (propY) propY.value = metric.y;
  if (propW) propW.value = metric.w;
  if (propH) propH.value = metric.h;

  if (measureGuideX) {
    measureGuideX.style.left = `${metric.guideX}px`;
    measureGuideX.style.height = `${metric.guideY}px`;
  }

  if (measureGuideY) {
    measureGuideY.style.top = `${metric.guideY}px`;
    measureGuideY.style.width = `${metric.guideX}px`;
  }

  if (rulerSelectionX) {
    rulerSelectionX.style.left = `${metric.guideX}px`;
    rulerSelectionX.style.width = `${metric.w}px`;
  }

  if (rulerSelectionY) {
    rulerSelectionY.style.top = `${metric.guideY}px`;
    rulerSelectionY.style.height = `${metric.h}px`;
  }

  if (measureTop) {
    measureTop.textContent = `X ${metric.x}`;
    measureTop.style.left = `${Math.max(44, metric.guideX - 12)}px`;
  }

  if (measureLeft) {
    measureLeft.textContent = `Y ${metric.y}`;
    measureLeft.style.top = `${Math.max(42, metric.guideY - 12)}px`;
  }

  if (measureWidth) {
    measureWidth.textContent = `W ${metric.w}`;
    measureWidth.style.left = `${metric.guideX + Math.max(18, metric.w / 2 - 18)}px`;
    measureWidth.style.top = `${Math.max(42, metric.guideY - 22)}px`;
  }

  if (measureHeight) {
    measureHeight.textContent = `H ${metric.h}`;
    measureHeight.style.left = `${metric.guideX + metric.w + 12}px`;
    measureHeight.style.top = `${metric.guideY + Math.max(10, metric.h / 2 - 10)}px`;
  }

  updateEditorInspector(layerName);
}

function layoutSidebar() {
  if (!sidebar) return;

  const blocks = Array.from(sidebar.querySelectorAll("[data-sidebar-block]"));
  const ordered = blocks
    .map((block) => ({
      block,
      priority: Number(block.dataset.collapsePriority || 0)
    }))
    .sort((a, b) => a.priority - b.priority);

  blocks.forEach((block) => block.classList.remove("is-collapsed"));

  let guard = 0;
  while (sidebar.scrollHeight > sidebar.clientHeight && guard < ordered.length) {
    const next = ordered[guard]?.block;
    if (next && !next.classList.contains("is-collapsed")) {
      next.classList.add("is-collapsed");
    }
    guard += 1;
  }
}

function setActiveButtonGroup(buttons, current) {
  buttons.forEach((button) => button.classList.toggle("is-active", button === current));
}

function renderTopbar() {
  const activeView = document.querySelector(`#view-${state.view}`);
  if (!activeView) return;

  pageTitle.textContent = activeView.dataset.title || "LINGO";
  eyebrow.textContent = activeView.dataset.eyebrow || "";
  pageSubtitle.textContent = activeView.dataset.subtitle || "";
  flowNote.textContent = flowNotes[state.view] || flowNotes.overview;

  const activeIndex = productionFlow.indexOf(state.view);
  flowSteps.forEach((item) => {
    const stepIndex = productionFlow.indexOf(item.dataset.flowStep);
    item.classList.toggle("is-active", activeIndex >= 0 && stepIndex === activeIndex);
    item.classList.toggle("is-complete", activeIndex >= 0 && stepIndex < activeIndex);
  });
}

function activateView(name) {
  const target = document.querySelector(`#view-${name}`);
  if (!target) return;

  state.view = name;
  views.forEach((view) => view.classList.toggle("is-active", view === target));
  renderTopbar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateOutlineByFormat() {
  const profile = formatProfiles[state.format] || formatProfiles["小红书图集"];
  const titleMap = [
    ["#block1Title", "#block1Text", "#block1Tag", profile.block1],
    ["#block2Title", "#block2Text", "#block2Tag", profile.block2],
    ["#block3Title", "#block3Text", "#block3Tag", profile.block3],
    ["#block4Title", "#block4Text", "#block4Tag", profile.block4]
  ];

  document.querySelector("#planningProductTitle").textContent = state.productTitle;
  document.querySelector("#planningPlatform").textContent = state.platform;
  document.querySelector("#planningFormat").textContent = profile.display;

  titleMap.forEach(([titleSel, textSel, tagSel, values]) => {
    document.querySelector(titleSel).textContent = values[0];
    document.querySelector(textSel).textContent = values[1];
    document.querySelector(tagSel).textContent = values[2];
    document.querySelector(tagSel).className = "tag";
    if (values[2].includes("强") || values[2].includes("重点")) {
      document.querySelector(tagSel).classList.add("good");
    }
    if (values[2].includes("拆") || values[2].includes("建议") || values[2].includes("校对") || values[2].includes("适配")) {
      document.querySelector(tagSel).classList.add("warn");
    }
  });
}

function updateGenerateSummary() {
  const profile = formatProfiles[state.format] || formatProfiles["小红书图集"];
  document.querySelector("#generateProjectTitle").textContent = state.productTitle;
  document.querySelector("#generateTarget").textContent = `${state.platform} / ${profile.display}`;
  document.querySelector("#generateCredits").textContent = `${state.selectedCost} 积分`;
}

function updateResultSummary() {
  const profile = formatProfiles[state.format] || formatProfiles["小红书图集"];
  document.querySelector("#resultsSummary").textContent = `${profile.resultSuffix} 当前目标平台为 ${state.platform}，已选模型 ${state.selectedModel}。`;
}

function updateEditorPreview() {
  const profile = formatProfiles[state.format] || formatProfiles["小红书图集"];
  document.querySelector("#editorPosterKicker").textContent = profile.kicker;
  document.querySelector("#editorPosterTitle").textContent = profile.title;
  document.querySelector("#editorPosterBody").textContent = profile.body;
  document.querySelector("#editorCta").textContent = profile.cta;
  document.querySelector("#editorPrice").textContent = `¥${state.price}`;
  document.querySelector("#editorCampaign").textContent = state.campaign || "活动信息";
}

function updateExportPreview() {
  const profile = formatProfiles[state.format] || formatProfiles["小红书图集"];
  const platformProfile = platformProfiles[state.selectedPlatformPreview] || platformProfiles["小红书"];
  const exportFormatMeta = {
    PNG: { label: "PNG", naming: `${platformProfile.naming}.png`, action: `一键导出 ${platformProfile.fileCount} 个 PNG 文件` },
    JPG: { label: "JPG", naming: `${platformProfile.naming}.jpg`, action: `一键导出 ${platformProfile.fileCount} 个 JPG 文件` },
    PSD: { label: "PSD", naming: `${platformProfile.naming}.psd`, action: `一键导出 ${platformProfile.fileCount} 个 PSD 文件` }
  };
  const currentExport = exportFormatMeta[state.selectedExportFormat] || exportFormatMeta.PNG;

  document.querySelector("#previewPanelTitle").textContent = profile.previewTitle.replace("平台", state.selectedPlatformPreview);
  document.querySelector("#previewPanelText").textContent = platformProfile.previewText;
  document.querySelector("#feedTitle").textContent = profile.title;
  document.querySelector("#feedMeta").textContent = `${profile.feedMeta} · ${platformProfile.meta}`;
  document.querySelector("#exportPlatformCount").textContent = "5";
  document.querySelector("#exportFileCount").textContent = String(platformProfile.fileCount);
  if (exportNaming) exportNaming.textContent = currentExport.naming;
  exportButton.textContent = currentExport.action;
}

function updateCandidateDetail(card) {
  const title = card.querySelector("strong")?.textContent || "候选图详情";
  const score = card.dataset.score || "86";
  state.selectedCandidate = {
    title,
    score,
    model: card.dataset.model || state.selectedModel,
    consistency: card.dataset.consistency || "94 / 100",
    readability: card.dataset.readability || "88 / 100",
    risk: card.dataset.risk || "低"
  };

  document.querySelector("#candidateTitle").textContent = title;
  document.querySelector(".score-ring").textContent = score;
  document.querySelector(".score-ring").style.background = `radial-gradient(circle at center, #fff 0 58%, transparent 59%), conic-gradient(var(--blue) 0 ${score}%, #e8eef7 ${score}% 100%)`;
  document.querySelector("#detailModel").textContent = state.selectedCandidate.model;
  document.querySelector("#detailConsistency").textContent = state.selectedCandidate.consistency;
  document.querySelector("#detailReadability").textContent = state.selectedCandidate.readability;
  document.querySelector("#detailRisk").textContent = state.selectedCandidate.risk;
}

function syncTaskValues() {
  const titleInput = document.querySelector("#productTitleInput");
  const platformSelect = document.querySelector("#platformSelect");
  const formatSelect = document.querySelector("#formatSelect");
  const salePriceInput = document.querySelector("#salePriceInput");
  const campaignInput = document.querySelector("#campaignInput");

  state.productTitle = titleInput.value.trim() || state.productTitle;
  state.platform = platformSelect.value.trim();
  state.format = formatSelect.value.includes("图集")
    ? "小红书图集"
    : formatSelect.value.includes("长图")
      ? "电商长图"
      : formatSelect.value.includes("海报")
        ? "商品海报"
        : "详情页切片";
  state.price = salePriceInput.value.trim() || state.price;
  state.campaign = campaignInput.value.trim() || state.campaign;

  updateOutlineByFormat();
  updateGenerateSummary();
  updateResultSummary();
  updateEditorPreview();
  updateExportPreview();
}

function openModal() {
  polishModal.classList.add("is-open");
  polishModal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  polishModal.classList.remove("is-open");
  polishModal.setAttribute("aria-hidden", "true");
}

function openDrawer() {
  creditsDrawer.classList.add("is-open");
  creditsDrawer.setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  creditsDrawer.classList.remove("is-open");
  creditsDrawer.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-go]").forEach((item) => {
  item.addEventListener("click", () => activateView(item.dataset.go));
});

document.querySelectorAll("[data-project-group]").forEach((item) => {
  item.addEventListener("click", () => {
    setActiveButtonGroup(document.querySelectorAll("[data-project-group]"), item);
    showToast("已切换项目组，上下文和操作记录已更新。");
  });
});

document.querySelectorAll("[data-toggle-accordion]").forEach((button) => {
  button.addEventListener("click", () => {
    button.closest(".accordion").classList.toggle("is-open");
  });
});

document.querySelector("#overviewPrompt")?.addEventListener("input", (event) => {
  const nextPrompt = event.target.value.trim();
  if (!nextPrompt) return;
  document.querySelector("#promptText").value = `${nextPrompt}。保持商品主体完整，控制背景复杂度，适配${state.platform}。`;
});

document.querySelector("#parseLinkButton")?.addEventListener("click", () => {
  syncTaskValues();
  showToast("商品链接解析完成，已补齐标题、平台建议和品牌资产。");
});

document.querySelector("#planningButton")?.addEventListener("click", () => {
  syncTaskValues();
  showToast("商品资料已带入内容规划，系统已生成首版 ContentOutline。");
});

document.querySelector("#confirmOutlineButton")?.addEventListener("click", () => {
  updateGenerateSummary();
  updateResultSummary();
  updateEditorPreview();
  showToast("已确认内容结构，接下来可以在约束下选择模型和原创度。");
});

document.querySelector("#platformSelect")?.addEventListener("change", syncTaskValues);
document.querySelector("#formatSelect")?.addEventListener("change", () => {
  syncTaskValues();
  const mapping = {
    "小红书图集": "小红书图集",
    "电商长图": "电商长图",
    "商品海报": "商品海报",
    "详情页切片": "详情页切片"
  };
  document.querySelectorAll("[data-segmented='format'] button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.format === mapping[state.format]);
  });
});

document.querySelectorAll("[data-segmented='format'] button").forEach((button) => {
  button.addEventListener("click", () => {
    setActiveButtonGroup(document.querySelectorAll("[data-segmented='format'] button"), button);
    state.format = button.dataset.format;
    const formatSelect = document.querySelector("#formatSelect");
    if (button.dataset.format === "小红书图集") formatSelect.value = "小红书连续图集";
    if (button.dataset.format === "电商长图") formatSelect.value = "电商长图";
    if (button.dataset.format === "商品海报") formatSelect.value = "商品海报";
    updateOutlineByFormat();
    updateGenerateSummary();
    updateResultSummary();
    updateEditorPreview();
    updateExportPreview();
    showToast(`已切换为${button.dataset.format}，系统重新计算了内容节奏和布局策略。`);
  });
});

const originRange = document.querySelector("#originRange");
const originValue = document.querySelector("#originValue");
const subjectField = document.querySelector("#subjectField");
const originHint = document.querySelector("#originHint");

if (originRange) {
  originRange.addEventListener("input", () => {
    const value = Number(originRange.value);
    originValue.textContent = `${value}%`;
    subjectField.style.display = value === 100 ? "none" : "grid";
    originHint.textContent = value < 35
      ? "参考相似风险偏高，建议提高原创度或补充主体优先提示词。"
      : value === 100
        ? "当前为完全原创化，系统仍会保留商品主体和品牌资产。"
        : "非 100% 时需要明确主体优先提示词，避免商品主体被改写。";
    originHint.classList.toggle("warn-text", value < 100);
  });
}

document.querySelectorAll(".model-card").forEach((card) => {
  card.addEventListener("click", () => {
    if (card.classList.contains("disabled")) {
      showToast("Midjourney 当前仅作为合规占位，不进入自动生成链路。");
      return;
    }

    setActiveButtonGroup(document.querySelectorAll(".model-card"), card);
    state.selectedModel = card.dataset.model;
    state.selectedCost = Number(card.dataset.cost || 10);
    document.querySelector("#selectedModel").textContent = state.selectedModel;
    document.querySelector("#selectedCost").textContent = `预计消耗约 ${state.selectedCost} 积分`;
    updateGenerateSummary();
  });
});

document.querySelectorAll("[data-open-modal='polish']").forEach((button) => {
  button.addEventListener("click", openModal);
});

document.querySelectorAll("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", closeModal);
});

polishModal?.addEventListener("click", (event) => {
  if (event.target === polishModal) closeModal();
});

document.querySelector("#applyPolish")?.addEventListener("click", () => {
  const prompt = document.querySelector("#promptText");
  const profile = formatProfiles[state.format] || formatProfiles["小红书图集"];
  prompt.value = `${state.platform} ${profile.display} 视觉，${state.productTitle}作为主体，价格 ¥${state.price}，保留品牌资产和商品一致性，背景清爽，标题位于安全区内。`;
  state.prompt = prompt.value;
  closeModal();
  showToast("已应用润色提示词，并保留主体优先信息。");
});

document.querySelector("[data-drawer='credits']")?.addEventListener("click", openDrawer);
document.querySelectorAll("[data-close-drawer]").forEach((button) => {
  button.addEventListener("click", closeDrawer);
});
creditsDrawer?.addEventListener("click", (event) => {
  if (event.target === creditsDrawer) closeDrawer();
});

document.querySelector("#generateButton")?.addEventListener("click", () => {
  syncTaskValues();
  updateResultSummary();
  showToast("已完成提示词自审，开始生成候选图。");
  window.setTimeout(() => activateView("results"), 700);
});

sizePresetSelect?.addEventListener("change", (event) => {
  updateSizePreset(event.target.value);
  showToast(`已切换尺寸预设：${event.target.value}。`);
});

[sizeWidth, sizeHeight].forEach((input) => {
  input?.addEventListener("input", () => {
    if (!sizePresetSelect || !sizePresetTag || !sizeHint) return;
    if (sizePresetSelect.value !== "自定义尺寸") {
      sizePresetSelect.value = "自定义尺寸";
    }
    sizePresetTag.textContent = `${sizeWidth?.value || "-"}×${sizeHeight?.value || "-"}`;
    sizeHint.textContent = "已切换为自定义尺寸，生成前请确认平台安全区和裁切风险。";
  });
});

document.querySelectorAll(".candidate-card").forEach((card) => {
  card.addEventListener("click", () => {
    setActiveButtonGroup(document.querySelectorAll(".candidate-card"), card);
    updateCandidateDetail(card);
  });
});

document.querySelectorAll(".platform-card").forEach((button) => {
  button.addEventListener("click", () => {
    setActiveButtonGroup(document.querySelectorAll(".platform-card"), button);
    state.selectedPlatformPreview = button.dataset.platform;
    updateExportPreview();
    showToast(`已切换到${button.dataset.platform}预览，导出文件数和命名规则已更新。`);
  });
});

document.querySelectorAll(".category-item").forEach((button) => {
  button.addEventListener("click", () => {
    setActiveButtonGroup(document.querySelectorAll(".category-item"), button);
    showToast(`已切换到${button.textContent.trim()}，可继续挑选资产或模板。`);
  });
});

document.querySelectorAll(".layer-item").forEach((button) => {
  button.addEventListener("click", () => {
    setActiveButtonGroup(document.querySelectorAll(".layer-item"), button);
    const label = button.querySelector("span")?.textContent || "图层";
    updateEditorMeasurement(label);
    showToast(`当前选中：${label}。`);
  });
});

document.querySelectorAll(".anchor-chip").forEach((button) => {
  button.addEventListener("click", () => {
    setActiveButtonGroup(document.querySelectorAll(".anchor-chip"), button);
    const text = button.textContent.trim();
    if (text.includes("A2")) updateEditorMeasurement("价格标签");
    if (text.includes("A1")) updateEditorMeasurement("主标题");
    if (text.includes("B1")) updateEditorMeasurement("商品主体");
    showToast(`已切换锚点：${text}。`);
  });
});

document.querySelectorAll(".tool-button").forEach((button) => {
  button.addEventListener("click", () => {
    setActiveButtonGroup(document.querySelectorAll(".tool-button"), button);
  });
});

document.querySelectorAll(".step-node").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".step-node").forEach((node) => {
      node.classList.remove("current");
    });
    button.classList.add("current");
    showToast(`已定位到动作节点：${button.querySelector("strong")?.textContent || "当前修改"}。`);
  });
});

document.querySelectorAll("[data-segmented='export-format'] button").forEach((button) => {
  button.addEventListener("click", () => {
    setActiveButtonGroup(document.querySelectorAll("[data-segmented='export-format'] button"), button);
    state.selectedExportFormat = button.dataset.exportFormat || button.textContent.trim();
    updateExportPreview();
    showToast(`导出格式已切换为 ${state.selectedExportFormat}。`);
  });
});

exportButton?.addEventListener("click", () => {
  const original = exportButton.textContent;
  exportButton.textContent = "正在检查并打包...";
  exportButton.disabled = true;

  window.setTimeout(() => {
    exportButton.textContent = "下载文件";
    exportButton.disabled = false;
    showToast(`导出完成：${state.selectedPlatformPreview} / ${document.querySelector("#exportFileCount").textContent} 文件。`);
  }, 1100);

  window.setTimeout(() => {
    exportButton.textContent = original;
  }, 4200);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (polishModal.classList.contains("is-open")) closeModal();
    if (creditsDrawer.classList.contains("is-open")) closeDrawer();
  }
});

window.addEventListener("DOMContentLoaded", () => {
  syncTaskValues();
  updateCandidateDetail(document.querySelector(".candidate-card.is-selected"));
  renderTopbar();
  layoutSidebar();
  updateEditorMeasurement("价格标签");
  updateSizePreset(sizePresetSelect?.value || "小红书图集 1080×1440");

  if (window.lucide) {
    window.lucide.createIcons();
  }
});

window.addEventListener("resize", layoutSidebar);
