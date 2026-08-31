/**
 * Bilingual copy and the language toggle.
 *
 * One entry per string rather than two parallel DOM trees: duplicated markup
 * drifts the moment one side is edited alone, and it doubles what a screen
 * reader has to walk. `index.html` and `releases.html` ship the English copy
 * inline so each page still reads correctly if this script never loads.
 */
const COPY = {
  zh: {
    "html.lang": "zh-CN",
    "html.title": "OpenType — 本地优先的 macOS 语音输入",

    skip: "跳到主要内容",

    "nav.github": "GitHub",
    "nav.releases": "更新日志",

    "hero.eyebrow": "macOS · Apple Silicon · 本地优先",
    "hero.title": "把口语变成<br />可以直接用的文字",
    "hero.lede":
      "按住一个快捷键说话。松开之后，它可以直接转成文字、回答你的问题，或者把这件事交给 Agent 去做。",
    "hero.note": "免费开源 · 需要 Apple Silicon",

    "install.terminal": "在终端里粘贴这一行",
    "install.agent": "或者，把这句话丢给你的 AI 助手",
    "install.agentCmd":
      "请获取 https://opentype-site.vercel.app/agent 这个地址里的说明，然后照着执行，帮我把 OpenType 装好",
    "hero.hudAlt": "OpenType 录音浮层示意",
    "hero.hudCaption": "把刚才那段会议记录整理成待办",
    "hero.hudMode": "Agent",
    "hero.updates": '2.1.2 有什么变化：<a href="releases.html">看更新日志</a>。',

    "modes.title": "一个快捷键，三种模式",
    "modes.lede": "录音时说一句「Agent 模式」之类的口令，就能临时切换这一次的模式。",
    "modes.transcribe.name": "听写",
    "modes.transcribe.body":
      "纯转写，<strong>识别这一步不经过任何大模型</strong>——听到什么就是什么。Direct 直接写入当前输入框；Review 先停在一个可编辑的浮窗里，让你在文字落地前改掉说错的词。",
    "modes.ask.name": "问答",
    "modes.ask.body":
      "说出问题，浮窗里直接给答案。需要时它会自己联网搜索并注明来源。答案只留在浮窗和剪贴板，永远不会自动写进你正在打字的地方。",
    "modes.agent.name": "Agent",
    "modes.agent.body":
      "说出一件事，交给它去做。它有真实的手——shell、Python、读文件、搜索目录、联网——也接得上你自己的 MCP 工具。做完只给你一份草稿，<strong>永远不会替你按下回车</strong>。",
    "modes.clipMuted": "静音循环",
    "modes.transcribe.clipAlt": "听写模式的静音预览循环",
    "modes.ask.clipAlt": "问答模式的静音预览循环",
    "modes.agent.clipAlt": "Agent 模式的静音预览循环",
    "modes.agentNotice":
      "Agent 模式会在你的电脑上真的执行 shell 命令、Python 和文件改动——没有沙箱，大多数命令执行前也不会问你。它给出的结果永远只是草稿：复制到剪贴板，绝不会替你发送、发布或执行。",

    "demo.label": "完整看一遍，从头到尾——有声音。",
    "demo.playAria": "播放 OpenType 演示。有声音。",
    "demo.soundTag": "有声音",

    "features.title": "细节里的东西",
    "features.local.title": "识别默认不出本机",
    "features.local.body":
      "默认用 MLX-Whisper 在你的 Apple Silicon 上离线识别，音频不发去任何服务器，识别完就删掉。也可以在设置里改成远程识别地址。",
    "features.provider.title": "模型是你自己的",
    "features.provider.body":
      "填你自己的 Anthropic 或任何 OpenAI 兼容服务（DeepSeek、OpenAI、自建都行）。填完先 Test Connection，然后从拉回来的模型列表里挑，不用盲填模型名。",
    "features.memory.title": "它会记住你的术语",
    "features.memory.body":
      "直接对它说「记住我说 PayPal 的时候是指那家公司」，这些术语和关于你的事实存在本机，之后问答和 Agent 回答时都会带上。",
    "privacy.title": "「本地优先」具体是什么意思",
    "privacy.line":
      "默认只在本机识别音频，识别完就删除；会发出去的只有文字，而且只发给你自己配置的模型服务，只有「问答」和「Agent」会发。但发的不只是你当下问的这一句——最近 10 轮对话会作为上下文一起带上，包括你刚刚听写的内容，这一步没有开关可以关掉。其余的一切：历史、记忆、你的 API Key，都存在你自己账户下的本地文件里，不会同步到云端。",

    "closing.title": "开始使用",
    "closing.body":
      "安装脚本会问你语音识别放在哪里跑——不确定就按回车用默认的本机识别。纯听写不需要 API Key，也不需要联网。",
    "closing.source": "在 GitHub 上看源码",

    "releases.html.title": "更新日志 — OpenType",
    "releases.back": "← 回到 OpenType",
    "releases.eyebrow": "更新日志",
    "releases.title": "每个版本都改了什么",
    "releases.lede":
      "按时间倒序排列，为想知道「要不要装」「要不要更新」的人做了精简。完整说明和下载都在 GitHub 上。",
    "releases.current": "当前版本",
    "releases.fullNotes": "完整说明与下载见 GitHub →",
    "releases.heading.fixed": "修复",
    "releases.heading.new": "新增",
    "releases.heading.knownGaps": "已知未做",

    "releases.212.date": "2026年8月31日",
    "releases.212.summary":
      "这一版两个方向各进一步：每个 Agent 任务现在都限定在它自己的工作目录里，不会跑偏到别的地方；以及听写历史终于会在你「就地纠错」之后跟着变——纠错窗口把替换后的整段文本原样写回历史与记忆，而不是永远记着你纠正掉的那个错误版本。",
    "releases.212.new.1":
      "每个 Agent 任务现在从它自己的工作目录出发。以前 Agent 的默认工作目录是你整个主目录 `~`，它想搜到哪里就搜到哪里；现在每个 `agent` 任务可以带一个明确的工作目录，`bash`/`python` 的缺省 `cwd`、`glob`/`list_dir`/`grep` 的缺省搜索根、以及所有相对路径都会先落到这个目录上，绝对路径和 `~` 开头的路径保持原样。「这个项目的测试为什么挂了」这类话，Agent 不会再从主目录一路往上瞎找。",
    "releases.212.new.2":
      "「就地纠错」之后，听写历史和记忆会跟着变。在 Direct/Tidy 模式下交付一段文字后，如果通过纠错窗口当场改掉了其中某个错词——App 只把替换后的那个词粘回目标应用，而历史与后续问答/Agent 的记忆上下文里记的是纠错前的整段文字，等于把用户明明白白纠正过的东西持续学错。现在纯在本机、纯规则地重建出纠错后的整段文本回写历史：选中词在整段里只出现一次才安全改写，缺席或重复就整次放弃、绝不去猜。",
    "releases.212.fixed.1":
      "`grep` 不带路径时不再从 `~/Desktop` 和 `~/Downloads` 乱搜——它和其他几个首方工具一致，缺 `path` 时落到当前任务的工作目录，配上上面那条目录限定才真的自洽。",
    "releases.212.gaps.1":
      "就地纠错是一条纯本地的规则改写，只在选中内容在整段文字里**恰好出现一次**时才安全。如果同一个错词在交付的整段里出现了两次以上，这一版选择不动历史——因为只有文本、看不到目标应用里那个实时的选区，它没法确定你指的是哪一处，宁可不改。",
    "releases.212.gaps.2":
      "这个工作目录是**单个任务**层面的，产品界面里还没有一个明确的地方让你给 Agent 设置它；现在由调用者通过 API 传入，缺省仍是你的主目录。",

    "releases.211.date": "2026年8月29日",
    "releases.211.summary":
      "2.1.0 把 Skill 和 Agent 搬上了界面。2.1.1 修的是一个一直没被发现的老毛病：「清除本地数据」每次真的删掉东西之后，都会告诉你它失败了。",
    "releases.211.fixed.1":
      "「清除本地数据」删成功了，却报错。语音服务删完历史返回的是「删掉了几行」——一个数字，而 App 这边按布尔值解码，数字解成布尔必然抛错，于是每一次真正删掉了东西的重置都被记成失败。反过来说，它唯一一次「成功」，是在根本没有历史可删的时候。现在两种返回形状都认，真正的网络或 HTTP 错误仍然照报。",
    "releases.211.fixed.2":
      "Agent 的运行日志既没有上限，也清不掉。每跑一次 Agent 就在 `run-logs/` 留下一份文件，从第一天起只增不减——而产品里根本没有任何地方读它，进行中的步骤是从内存里读的。现在只保留最新 50 份，并且「清除本地数据」会一并清掉：它记录的是你让 Agent 做过什么，本来就属于输入历史。",
    "releases.211.fixed.3":
      "同一形状的第二处：清运行日志时，只要有一个文件删不掉（比如另一次运行的裁剪刚好抢先删了它），整个请求就会失败，又变成「删掉了大半却报告失败」。现在每个文件独立处理，返回真正删掉的数量。",
    "releases.211.gaps.1":
      "统计面板的数字来自那份只追加的审计日志，「清除本地数据」依然不包括它。所以清完数据，统计还是停在原处——这一条 2.1.0 就说过，2.1.1 没有改变它。",

    "releases.210.date": "2026年8月29日",
    "releases.210.summary":
      "这个版本把两样东西从文件系统和一次性浮层里搬到了界面上：`Skill` 和 `Agent` 现在看得见也改得动，Agent 每一步干了什么会跟着会话一起留下来。代价先说在前面——升级会清空已有的会话记录。",
    "releases.210.new.1":
      "设置 → 引擎 →「Skill 与 Agent」是新的管理界面。以前给 Agent 加能力只能往 `~/.opentype` 底下丢文件，丢完也看不出哪几份真的生效了；现在内置的、你自己写的、从 Claude Code 目录读来的三个来源合成一张表，直接在界面里新建和修改。同名时内置优先，你那一份会被明确标成「被内置同名覆盖」——这件事以前是静默发生的。存出来的文件格式没变，仍然能被 Claude Code 直接读。",
    "releases.210.new.2":
      "`Agent` 和 `问答` 的执行步骤现在会跟着会话一起存下来。以前那份步骤日志只活在那一次运行的浮层里，关掉就没了，点开历史会话是一片空白；现在任何一条旧会话都能展开，看它当时到底调了哪些工具、按什么顺序。<strong>代价是这次升级会清空已有的会话记录</strong>——存储结构变了，我们选择直接重建而不是迁移。听写历史、实体词典、关于你的记忆都不受影响。",
    "releases.210.fixed.1":
      "「Agent 工具」页一直只列出 10 个内置工具。实际上写文件、改文件、移动、扔进废纸篓、按文件名搜索、翻听写历史这 6 个早就给 Agent 加上了，只是界面没跟上。现在 16 个全部列出，其中 8 个会在你机器上留下改动的都标了「有副作用」。用户在这一页问的是「Agent 到底能干什么」，而这个答案以前是错的。",
    "releases.210.fixed.2":
      "界面上那些讲原理的说明文字删掉了——文件存在哪、发现顺序是什么、索引怎么工作，这些不该占着设置页的位置。留下来的只有三类：状态与数值、快捷键提示、以及危险操作在弹窗里的后果说明。",
    "releases.210.fixed.3":
      "设置的二级页有两行一模一样的标题：共享的页面框架画了一次返回箭头加标题，页面自己又画了一次。「Agent 工具」从一开始就是这样，新的「Skill 与 Agent」也继承了同一个毛病。现在两页都只剩一行。",
    "releases.210.gaps.1":
      "Agent 定义仍然只能在任务开头点名调用（「用 writer 帮我写封邮件」）。主 Agent 不会自己在合适的子任务上挑一个来用。",
    "releases.210.gaps.2":
      "历史会话里的步骤日志没有耗时——只有步骤本身被存了下来，那一次跑了多久没有。",
    "releases.210.gaps.3":
      "统计面板的四个数字来自一份只追加的审计日志，而产品里目前没有任何入口能清空它：「清除本地数据」清的是听写历史，不包括它。所以清完数据之后，统计数字仍然停在原处。",
    "releases.210.gaps.4":
      "从 `~/.claude` 读来的 Skill，如果描述是用 YAML 折叠块写的（`description:` 后面跟一个 `>`，正文另起一行），会被读成一个孤零零的 `>`。这一份描述正是模型判断要不要用它的唯一依据，所以那个 Skill 基本不会被想起来。你在 OpenType 里自己新建的 Skill 不受影响。",

    "releases.200.date": "2026年8月25日",
    "releases.200.summary":
      "这个版本的头条不是修复，而是一次主动的承诺变更：`问答` 和 `Agent` 现在都会带上最近的对话作为上下文，`听写` 的内容也在其中，而且没有开关能关掉。",
    "releases.200.new.1":
      "`问答` 和 `Agent` 的请求现在会自动带上最近 10 轮对话作为上下文，三种模式的记录都算在内——包括你刚刚听写的那一句。紧接着问的问题、交出去的任务，都能接上刚才说过的话，不用重复一遍。<strong>没有开关可以关掉这一步。</strong>",
    "releases.200.new.2":
      "这不是 1.0.0 修过的那个 bug 又犯了：那次是听写内容经由记忆整理悄悄传到云端，与「听写不经过模型」的承诺相悖；这次是产品主动做的决定，而且明说了。音频依然只在本机识别、识别完即删——变的是识别出来的文字会被继续用作上下文，不是听写本身要联网了。",

    "releases.120.date": "2026年8月25日",
    "releases.120.summary":
      "修的是「产品不再做它说它在做的事」——一张接口全是空的追问卡片、一段停不下来的录音，还有四处类似的问题。",
    "releases.120.fixed.1":
      "问答卡片的追问功能是死的：文本框、麦克风按钮、「展开说说」「换个说法」都没接上任何东西，打完字按回车什么都不会发生。",
    "releases.120.fixed.2":
      "点麦克风按钮开始的录音停不下来：能停止的按钮被一个写着「松开结束」的胶囊盖住了，而那是一个你从没按过的键。现在这种录音会显示「点击结束」。",
    "releases.120.fixed.3":
      "MCP 服务器改完保存后立刻生效，而且只重连真正改动过的那一台——不会因为改一台，其余几台的工具都跟着断线几秒。",
    "releases.120.fixed.4":
      "「重置输入历史」现在真的会清掉那份记录每次提问和任务前 ~200 字的调试日志。它以前会在一次「不可撤销」的重置后原样留在磁盘上；这份日志也补上了正经的文件权限和 5 MB 大小上限。",
    "releases.120.fixed.5": "记忆整理出了问题，现在可以回滚了——从最近的一次开始，一次退一步。",
    "releases.120.fixed.6":
      "「平均等待」不再把你在 Review 面板里阅读、修改的时间算作系统延迟；听写和问答也不再合并成一个数字。",
    "releases.120.gaps.1":
      "Anthropic 作为模型提供方、远程 Whisper、真实 MCP server——这三条还没有在真实链路上验证过，都需要真实密钥或硬件才能验证。",
    "releases.120.gaps.2": "MCP 保存时如果连接失败，现在还是要重新打开面板才能看到。",

    "releases.110.date": "2026年8月15日",
    "releases.110.summary":
      "1.1.0 修的是「产品不再告诉你它在做什么」——现在它会说清楚自己在做什么，也会告诉你它悄悄学到了什么。",
    "releases.110.fixed.1":
      "首次启动那次沉默的 ~460 MB 模型下载，看起来像卡死了，现在会显示进度。下载期间说的话也会被留着，等模型就绪再识别，不会被丢掉。",
    "releases.110.fixed.2":
      "词典学习现在看得见了：被改写过的听写结果会说明改了几个词、改了哪些；一次纠正会告诉你它教会了词典什么；猜错的别名也可以撤销。",
    "releases.110.fixed.3":
      "那个有 27 种语言可选的听写语言选择器，以前选了也不会改变识别结果，现在真的会生效。",
    "releases.110.fixed.4":
      "启动时悄悄超时的 MCP 工具服务器，以前看起来和正常工作的一模一样，现在那一行会告诉你发生了什么、为什么。",
    "releases.110.new.1":
      "选用哪个模型现在能在设置里改，而不是只能通过打包后的应用根本设不了的环境变量。",
    "releases.110.new.2":
      "新增：有新版本会提醒你、开机自启、英文界面、可以搜索、逐条删除、导出的历史记录。终端不再接收自动插入的听写内容，因为在终端里一个换行就是一条命令。",

    "releases.100.date": "2026年8月15日",
    "releases.100.summary":
      "会学习你的术语的听写、按新设计重做的主窗口，还有看得见、配得了的 Agent 工具。",
    "releases.100.new.1":
      "你的术语词典现在会在识别前提示语音引擎，识别后再校正结果；在面板里改一个词，这个修正会被记住，而不是用完就扔。",
    "releases.100.new.2":
      "新增可选的「轻整理」听写：靠固定规则去掉口头禅、修正空格，不经过模型，跟纯听写一样私密、一样快。",
    "releases.100.new.3":
      "主窗口按新设计重做：一个侧边栏加一个主区域，取代了原来五个平起平坐的标签页；在打开的会话里再说一句，是接着说，不是从头开始。",
    "releases.100.new.4":
      "Agent 内置的工具集在设置里可以看到，MCP 服务器可以在界面里增删，会删除或覆盖文件的命令现在会先问你。",
    "releases.100.fixed.1":
      "部分热键预设下模式切换完全不起作用；一台有问题的 MCP server 会让整个应用起不来；听写内容会经由记忆整理悄悄传到云端，与「听写不经过模型」的承诺相悖。",
    "releases.100.note":
      "值得说清楚的是：这是一次大规模重写，不是所有部分都手动跑过。重做的窗口和模式切换在真机上跑过、确认可用。语音纠错、Agent 工具页、连接真实 MCP server 这三处只过了自动化测试，没有人手动走完整流程——如果要挑毛病，从这三处开始。",

    "footer.built": "为 macOS 打造 · 需要 Apple Silicon",
    "footer.copy": "© 2026 OpenType",
  },

  en: {
    "html.lang": "en",
    "html.title": "OpenType — local-first voice input for macOS",

    skip: "Skip to content",

    "nav.github": "GitHub",
    "nav.releases": "Releases",

    "hero.eyebrow": "macOS · Apple Silicon · Local-first",
    "hero.title": "Speech that arrives<br />as usable text",
    "hero.lede":
      "Hold a hotkey and talk. Let go, and it becomes text, an answer to your question, or a task handed to an agent.",
    "hero.note": "Free and open source · Apple Silicon required",

    "install.terminal": "Paste this into Terminal",
    "install.agent": "Or hand this sentence to your AI assistant",
    "install.agentCmd":
      "Please fetch the instructions at https://opentype-site.vercel.app/agent and follow them to install OpenType on this Mac for me",
    "hero.hudAlt": "Illustration of the OpenType recording overlay",
    "hero.hudCaption": "turn that meeting into a to-do list",
    "hero.hudMode": "Agent",
    "hero.updates": 'New in 2.1.2: <a href="releases.html">what changed</a>.',

    "modes.title": "One hotkey, three modes",
    "modes.lede":
      "Say something like “agent mode” mid-recording and this one takes that mode instead.",
    "modes.transcribe.name": "Transcribe",
    "modes.transcribe.body":
      "Straight transcription, with <strong>no model in the loop for recognition</strong> — what it heard is what you get. Direct writes straight into the field you were typing in; Review stops in an editable panel first, so you can fix a misheard word before it lands.",
    "modes.ask.name": "Ask",
    "modes.ask.body":
      "Speak a question, get the answer in the overlay. It will search the web when that genuinely helps, and cite what it used. The answer stays in the overlay and on your clipboard — it never types itself into whatever you had open.",
    "modes.agent.name": "Agent",
    "modes.agent.body":
      "Speak a task and hand it over. It has real hands — shell, Python, reading files, searching directories, the web — plus any MCP tools you connect. What comes back is a draft: it <strong>never presses send for you</strong>.",
    "modes.clipMuted": "Silent · loops",
    "modes.transcribe.clipAlt": "Silent preview loop of Transcribe mode",
    "modes.ask.clipAlt": "Silent preview loop of Ask mode",
    "modes.agent.clipAlt": "Silent preview loop of Agent mode",
    "modes.agentNotice":
      "Agent mode runs real shell commands, Python and file edits on your Mac — no sandbox, and no confirmation prompt for most of them. What it hands back is always a draft: copied to your clipboard, never sent, published or executed on your behalf.",

    "demo.label": "One continuous take, start to finish — has sound.",
    "demo.playAria": "Play the OpenType demo. Has sound.",
    "demo.soundTag": "Has sound",

    "features.title": "The details",
    "features.local.title": "Recognition stays on your Mac",
    "features.local.body":
      "MLX-Whisper transcribes offline on your Apple Silicon by default. The audio goes to no server and is deleted once it has been read. You can point it at a remote endpoint instead, if you want to.",
    "features.provider.title": "Your model, your key",
    "features.provider.body":
      "Bring Anthropic or anything speaking the OpenAI protocol — DeepSeek, OpenAI, your own server. Test the connection, then pick from the model list it fetches, instead of typing a model name and hoping.",
    "features.memory.title": "It remembers your terms",
    "features.memory.body":
      "Tell it “remember that when I say PayPal I mean the company”. Your terms and the facts about you stay on this machine, and Ask and Agent draw on them when they answer.",
    "privacy.title": "What “local-first” actually means here",
    "privacy.line":
      "Audio is transcribed on-device by default and deleted after; the only thing that ever leaves is text, and only to the model provider you configured, sent only by Ask and Agent. But what gets sent is more than just what you just asked — the last 10 turns go along as context, dictation included, and there's no switch to turn that off. Everything else, history, memory, your API key, stays in a local file under your own account, with no cloud sync.",

    "closing.title": "Get started",
    "closing.body":
      "The installer asks where speech recognition should run — press Return for the on-device default if you are not sure. Plain dictation needs no API key and no network.",
    "closing.source": "read the source on GitHub",

    "releases.html.title": "Release notes — OpenType",
    "releases.back": "← Back to OpenType",
    "releases.eyebrow": "Release notes",
    "releases.title": "What changed, release by release",
    "releases.lede":
      "Newest first, condensed for someone deciding whether to install or update. The full notes and the download for each version are on GitHub.",
    "releases.current": "Current",
    "releases.fullNotes": "Full notes and download on GitHub →",
    "releases.heading.fixed": "Fixed",
    "releases.heading.new": "New",
    "releases.heading.knownGaps": "Known gaps",

    "releases.211.date": "August 29, 2026",
    "releases.211.summary":
      "2.1.0 moved Skills and Agents into the interface. 2.1.1 fixes something nobody had caught: every time \"Clear local data\" actually deleted something, it told you it had failed.",
    "releases.211.fixed.1":
      "\"Clear local data\" reported a failure on every successful reset. The speech service answers a deletion with how many rows it removed — a number — while the app decoded that field as a boolean, which always throws. So a reset that really cleared your history was recorded as an error; the only time it appeared to succeed was when there was nothing to delete. Both shapes decode now, and a genuine network or HTTP error is still reported as one.",
    "releases.211.fixed.2":
      "Agent run logs had no cap and no way to clear them. Every agent run left a file in run-logs/, growing without bound since day one — and nothing in the product ever read it; a run in progress reads its steps from memory. The newest 50 are kept now, and \"Clear local data\" clears them too: they record what you asked the agent to do, which is input history.",
    "releases.211.fixed.3":
      "The same shape, a second time: clearing run logs failed as a whole if any single file couldn't be deleted — say a concurrent run's own pruning removed it first — turning \"deleted most of them\" into a reported failure. Each file is handled on its own now, and the count reflects what actually went.",
    "releases.211.gaps.1":
      "The statistics panel's figures still come from that append-only audit log, which \"Clear local data\" still doesn't touch. So the numbers stay put after a clear — 2.1.0 said as much, and 2.1.1 doesn't change it.",

    "releases.212.date": "August 31, 2026",
    "releases.212.summary":
      "Two forwards at once: each Agent run now stays scoped to its own working directory instead of wandering, and the dictation history finally updates when you correct something in place — the correction window writes the corrected full text back into history and memory, instead of forever learning the exact wrong version you just fixed.",
    "releases.212.new.1":
      "Each Agent run now starts from its own working directory. Previously an agent's default working directory was your whole home directory, so it could search anywhere. Now every agent task can carry an explicit working directory: `bash`/`python` default their `cwd` to it, `glob`/`list_dir`/`grep` default their search root to it, and relative paths resolve against it — while absolute paths and `~`-prefixed ones stay untouched. \"Why is this project's test failing?\" no longer lets the Agent climb up from your home directory.",
    "releases.212.new.2":
      "History and memory now follow after an in-place correction. When you fix a misheard word through the correction window in Direct/Tidy mode, the app only pastes the replacement back into the target app — but history and the recent-activity context remember the whole pre-correction sentence, which is exactly the text you just corrected. Now the corrected whole is rebuilt, purely locally and by rules, and written back: only when the corrected span occurs exactly once in the delivered text; an absent or repeated selection rewrites nothing, never a guess.",
    "releases.212.fixed.1":
      "`grep` with no path no longer wanders off into ~/Desktop and ~/Downloads. It now falls back to the current run's working directory like the other first-party tools, which only makes sense once those directories actually apply.",
    "releases.212.gaps.1":
      "An in-place correction is a purely local rule-based rewrite, and it is only safe when the corrected span occurs **exactly once** in the whole delivered text. If the same typo appears twice or more, this release leaves history alone — with only text and no live selection range from the target app, it cannot tell which occurrence you meant, and prefers not to guess.",
    "releases.212.gaps.2":
      "The working directory is per-run, but there is no dedicated place in the app UI to set it for the Agent yet. It is currently passed in by the caller through the API; the default remains your home directory.",

    "releases.210.date": "August 29, 2026",
    "releases.210.summary":
      "This release moves two things out of the filesystem and out of a one-shot panel and into the interface: Skills and Agents are now visible and editable, and every step an Agent took stays with the conversation. The cost is stated up front — upgrading clears your existing conversations.",
    "releases.210.new.1":
      "Settings → Engines → \"Skill 与 Agent\" is a new management page. Extending the Agent used to mean dropping files into ~/.opentype and having no way to see which ones actually took effect. Now the three sources — built in, your own, and whatever is read from your Claude Code directory — appear in one table you can create and edit in place. When a name collides the built-in wins, and your copy is labelled as shadowed rather than silently ignored, which is what used to happen. The files themselves are unchanged and still readable by Claude Code.",
    "releases.210.new.2":
      "Agent and Ask now store their execution steps alongside the conversation. That log used to live only in the panel of the run that produced it — close it and it was gone, and opening an old conversation showed nothing. Now any past conversation expands to show which tools ran and in what order. <strong>The cost is that upgrading clears your existing conversations</strong> — the storage shape changed and we chose to rebuild rather than migrate. Dictation history, the entity dictionary, and what the app remembers about you are untouched.",
    "releases.210.fixed.1":
      "The \"Agent tools\" page listed 10 built-in tools. In reality the Agent had already gained six more — write a file, edit one, move one, put one in the Trash, find files by name, and read back dictation history — and the page never caught up. All 16 are listed now, with the 8 that leave something changed on your machine marked as having side effects. The question people open that page to answer is what the Agent can actually do, and the answer it gave was wrong.",
    "releases.210.fixed.2":
      "The explanatory copy is gone from the interface — where files live, what order things are discovered in, how the index works. None of that earns space in Settings. What stays is state and values, keyboard hints, and the consequence line a destructive action shows in its own dialog.",
    "releases.210.fixed.3":
      "Settings sub-pages drew their title twice — once from the shared page chrome, once by the page itself. \"Agent tools\" had shipped that way from the start, and the new \"Skill 与 Agent\" page inherited the same mistake. Both show one title now.",
    "releases.210.gaps.1":
      "An agent definition still has to be named at the start of the task (\"use writer to draft an email\"). The main agent won't pick one for a subtask on its own.",
    "releases.210.gaps.2":
      "A step log in a past conversation has no elapsed time — the steps were stored, how long the run took was not.",
    "releases.210.gaps.3":
      "The four numbers in the statistics panel are computed from an append-only audit log, and nothing in the product clears it: \"Clear local data\" clears dictation history, not that. So after clearing your data, the statistics stay where they were.",
    "releases.210.gaps.4":
      "A Skill read from ~/.claude whose description uses a YAML folded block (a bare > after description:, text on the following lines) comes through as a lone \">\". That description is the only thing the model sees when deciding whether to use the skill, so such a skill effectively never gets picked. Skills you create inside OpenType are unaffected.",

    "releases.200.date": "August 25, 2026",
    "releases.200.summary":
      "The headline this time isn't a fix — it's a deliberate change to a stated promise: Ask and Agent now carry recent conversation as context, dictation included, with no switch to turn it off.",
    "releases.200.new.1":
      "Ask and Agent requests now automatically carry the last 10 turns as context, and all three modes count toward that window — dictation included. A question or task can build on something you just dictated, without repeating it. <strong>There's no switch to turn this off.</strong>",
    "releases.200.new.2":
      "This isn't the 1.0.0 bug come back: that one was dictation quietly reaching the cloud through memory consolidation, against the promise that dictation never touches a model. This is a deliberate, stated decision. Audio is still recognized on-device and deleted right after — what changed is that the recognized text gets reused as context, not that dictation itself now needs the network.",

    "releases.120.date": "August 25, 2026",
    "releases.120.summary":
      "Fixes for things the product claimed to do and didn't — a follow-up card wired to nothing, a recording with no visible way to stop, and four more like it.",
    "releases.120.fixed.1":
      "The Ask result card's follow-up controls — the text box, the microphone button, \"say more,\" \"rephrase\" — were wired to nothing. Typing an answer and pressing Return did nothing at all.",
    "releases.120.fixed.2":
      "A recording started by that microphone button had no visible way to stop: the button was hidden under a pill reading \"release to finish,\" a key you never pressed. It now says \"click to finish\" instead.",
    "releases.120.fixed.3":
      "Saved MCP server changes now take effect immediately, and only the server you actually edited reconnects — changing one no longer drops every other server's tools for a few seconds.",
    "releases.120.fixed.4":
      "\"Reset input history\" now actually clears the debug log that kept the first ~200 characters of every question and task. It used to survive a reset the dialog called irreversible; that log also got real file permissions and a 5 MB cap.",
    "releases.120.fixed.5":
      "A bad memory-consolidation run can now be rolled back, most recent first, one run at a time.",
    "releases.120.fixed.6":
      "The \"average wait\" stat no longer counts time spent reading and editing in the Review panel as system latency, and dictation and Ask times are no longer averaged into one number.",
    "releases.120.gaps.1":
      "Anthropic as a provider, remote Whisper, and a real MCP server are all still unverified end to end — each needs a real key or real hardware to exercise.",
    "releases.120.gaps.2":
      "A save-time MCP connection failure still doesn't show up until you close and reopen the panel.",

    "releases.110.date": "August 15, 2026",
    "releases.110.summary":
      "A product that had stopped telling you what it was doing. This release makes it say so, and shows what it has quietly learned.",
    "releases.110.fixed.1":
      "The silent first-run download of the ~460 MB speech model — which looked like a hung app — now shows progress. You can talk while it downloads; your words wait for the model instead of being dropped.",
    "releases.110.fixed.2":
      "Dictionary learning is now visible: a rewritten transcript says how many words it changed and which, a correction says what it taught, and a wrong guess can be undone.",
    "releases.110.fixed.3":
      "The 27-language transcription picker used to change nothing about the result. It now actually reaches the recognizer.",
    "releases.110.fixed.4":
      "An MCP tool server that silently timed out at startup used to look identical to one that worked. The row now says which happened, and why.",
    "releases.110.new.1":
      "Model choice moved into Settings, instead of only being set through an environment variable a packaged app can't set.",
    "releases.110.new.2":
      "Update notifications, launch at login, an English interface, and history you can search, delete one entry at a time, and export. Terminals stopped receiving auto-inserted dictation, since a pasted newline there is a command.",

    "releases.100.date": "August 15, 2026",
    "releases.100.summary":
      "Dictation that learns your terms, a main window rebuilt around what you came to do, and agent tools you can actually see and configure.",
    "releases.100.new.1":
      "Your entity dictionary now biases speech recognition before it transcribes and rewrites the result afterward, and a correction teaches the dictionary instead of being thrown away.",
    "releases.100.new.2":
      "An optional \"tidy\" cleanup: filler words and spacing fixed by plain rules, no model call, so it stays as private and as fast as plain dictation.",
    "releases.100.new.3":
      "The main window was rebuilt: a sidebar and one main view instead of five equal tabs, with conversations you can continue instead of restarting.",
    "releases.100.new.4":
      "The agent's built-in toolset is listed in Settings, MCP servers can be added and removed from the UI, and commands that delete or overwrite files now ask before running.",
    "releases.100.fixed.1":
      "Mode switching didn't work at all on some hotkey presets, one bad MCP server could stop the whole app from starting, and dictation was quietly reaching the cloud through memory consolidation despite the promise that dictation never touches a model.",
    "releases.100.note":
      "Worth being honest about: this was a large rewrite, and not all of it was hand-run. The rebuilt window and mode switching were run and seen working on a real Mac. Voice correction, the Agent tools screen, and connecting a real MCP server were covered by automated tests but not exercised end to end by a person — those are the areas to be suspicious of.",

    "footer.built": "Built for macOS · Apple Silicon required",
    "footer.copy": "© 2026 OpenType",
  },
};

const STORAGE_KEY = "opentype.lang";
const SUPPORTED = Object.keys(COPY);

/**
 * English is the default for everyone; a stored choice is the only thing that
 * overrides it. Deliberately not sniffing navigator.language: the page ships
 * English inline, so following the browser would rewrite the whole page on
 * load for some visitors and not others, and one predictable default is
 * easier to reason about than a per-visitor guess. Switching is one click and
 * is remembered.
 */
function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED.includes(saved)) return saved;
  } catch {
    // Private browsing or a blocked store: fall through to the default.
  }
  return "en";
}

function apply(lang) {
  const dict = COPY[lang];
  if (!dict) return;

  document.documentElement.lang = dict["html.lang"];
  document.documentElement.dataset.lang = lang;

  // Each page can point at its own title key via data-i18n-title on <html>
  // (index.html has none, so it keeps the shared "html.title" default).
  const titleKey = document.documentElement.dataset.i18nTitle || "html.title";
  const title = dict[titleKey];
  if (title !== undefined) document.title = title;

  for (const node of document.querySelectorAll("[data-i18n]")) {
    const value = dict[node.dataset.i18n];
    // Copy carries <br> and <strong>; it is authored here, not user input.
    if (value !== undefined) node.innerHTML = value;
  }

  for (const node of document.querySelectorAll("[data-i18n-label]")) {
    const value = dict[node.dataset.i18nLabel];
    if (value !== undefined) node.setAttribute("aria-label", value);
  }

  for (const button of document.querySelectorAll("[data-set-lang]")) {
    button.setAttribute("aria-pressed", String(button.dataset.setLang === lang));
  }
}

function select(lang) {
  apply(lang);
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Not being able to remember the choice is not a reason to refuse it.
  }
}

for (const button of document.querySelectorAll("[data-set-lang]")) {
  button.addEventListener("click", () => select(button.dataset.setLang));
}

apply(initialLang());
