import {
  BellIcon,
  BoltIcon,
  DocumentTextIcon,
  FolderIcon,
  MagnifyingGlassIcon,
  UserIcon,
  CameraIcon,
  ChartBarIcon,
  ChatBubbleOvalLeftIcon,
  CodeBracketIcon,
  Cog6ToothIcon,
  CubeIcon,
  CursorArrowRaysIcon,
  EnvelopeIcon,
  H1Icon,
  HeartIcon,
  HomeIcon,
  MapIcon,
  MapPinIcon,
  MusicalNoteIcon,
  PaperAirplaneIcon,
  PencilIcon,
  PhotoIcon,
  RectangleGroupIcon,
  Squares2X2Icon,
  SwatchIcon,
  TicketIcon,
  WalletIcon,
} from "@heroicons/react/24/outline";
import type { ReactNode } from "react";
import { AspectRatioDemo, CheckboxGroupDemo, FieldsetDemo, FileInputDemo, InputGroupDemo, MenubarDemo, PageHeaderDemo, SelectDemo, SliderDemo, StatusDotDemo, StyleProviderDemo, SwatchPickerDemo, ToolbarDemo } from "../components/style-demos";
import { MiniPlayerDemo, VinylDemo } from "../components/media-demos";
import { PricingCardsDemo } from "../components/pricing-demos";
import { EnhanceDemo, PlayDemo } from "../components/batch-demos";
import { ConfirmPopoverDemo, ContextMenuDemo, DialogDemo } from "../components/dialog-demos";
import { FeedDemo, NotificationBellDemo, ProgressBarDemo, SidebarDemo, TourDemo } from "../components/more-demos";
import { DataTableDemo, LeaderboardDemo } from "../components/data-demos";
import { CommentThreadDemo, LiveStatCardDemo, ProductCardDemo } from "../components/content-demos";
import { RevealDemo, ScrollProgressDemo } from "../components/effect-demos";
import { AccountsDemo, ApiKeyDemo, ChecklistDemo, MagicLinkDemo, PasskeyDemo, RecoveryDemo, SessionsDemo, SignInDemo, SignUpDemo, UserMenuDemo, VerifyDemo } from "../components/auth-demos";
import { AvatarPickerDemo, AvatarUploadDemo, OtpDemo, AddButtonDemo, CartDemo, NotchDialDemo, PromoDemo, PatternLockDemo, RichTextToolbarDemo, SignaturePadDemo, RangeSliderDemo, StatefulButtonDemo } from "../components/input-demos";
import { OrbDemo } from "../components/ai-demos";
import { AddressDemo, AttachmentDemo, BeamDemo, WaterDemo, ConsentDemo, DeviceDemo, StarfieldDemo, TrailDemo, KpiDemo, LyricsDemo, PaymentPickerDemo, PhoneDemo, RateDemo, ResetDemo, TokenMeterDemo, ToolCallDemo, TooltipDemo, TrackListDemo, TwoFactorDemo, VolumeDemo, WaveformDemo } from "../components/new-demos";
import { AmountDemo, BalanceDemo, CandlesDemo, CardDemo, ConverterDemo, CreditCardDemo, LoanDemo, SavingsDemo, TickerDemo, TipDemo, TransactionsDemo } from "../components/finance-demos";
import {
  Counter,
  CopyButton as SmoCopyButton,
  Dock,
  ExpandCard,
  BillingToggle,
  ChatMessage,
  FlowText,
  Accordion,
  BentoGrid,
  Carousel,
  ColorPicker,
  CommandPalette,
  CompareSlider,
  Dialog,
  HoldButton,
  Kanban,
  FilterList,
  UptimeBar,
  DiffView,
  TransferList,
  PropertyList,
  Schedule,
  SwipeList,
  Popover,
  Dropdown,
  HoverCard,
  Lightbox,
  Masonry,
  Sidebar,
  EmptyState,
  Tree,
  PlanPicker,
  SeatsCalculator,
  OrderSummary,
  PromoBanner,
  UsageMeter,
  StackedBarChart,
  ScatterChart,
  Treemap,
  WaterfallChart,
  BulletChart,
  DumbbellChart,
  RadialBarChart,
  SegmentedBar,
    Sheet,
  Tabs,
  Timeline,
  ProximityText,
  ScrollFillText,
  SlotText,
  SplitText,
  TextHighlight,
  Typewriter,
  UnderlineLink,
  VelocityMarquee,
  MessageActions,
  PromptInput,
  ShimmerText,
  SuggestionChips,
  ThinkingPanel,
  ToolSteps,
  TypingIndicator,
  PlanCompare,
  PricingSlider,
  Avatar,
  AvatarGroup,
  ExpandList,
  MagneticTiles,
  MeshArt,
  ParallaxTicket,
  SlideToConfirm,
  SwipeDeck,
  CopyCommand,
  GlassLens,
  GooMenu,
  LikeButton,
  MorphIsland,
  SideNav,
  WheelPicker,
  AreaChart,
  FunnelChart,
  Gauge,
  HBarChart,
  Heatmap,
  LineChart,
  RadarChart,
  RingChart,
  BarChart,
  DonutChart,
  FileDrop,
  ProfileCard,
  Sparkline,
  StatCard,
  FloatingInput,
  PasswordInput,
  PricingTable,
  SearchInput,
  TagInput,
  JellySlider,
  MorphSelect,
  MorphTooltip,
  NumberStepper,
  OtpInput,
  SpringMenu,
  StarRating,
  StreamingText,
  Toggle,
  WordRoll,
  MagneticButton,
  Marquee,
  PillNav,
  ScrambleText,
  SpotlightCard,
  StackedCards,
  TextReveal,
  TiltCard,
  FillButton,
  Knob,
  PullCord,
  ScratchReveal,
  SplitPane,
  ReorderList,
  Skeleton,
  Calendar,
  Ripple,
  Confetti,
  Aurora,
  Breadcrumbs,
  Stepper,
  Pagination,
  TabBar,
  FlyoutNav,
  ArrowButton,
  SegmentedControl,
  Checkbox,
  CountedTextarea,
  SplitButton,
  FollowButton,
  AddToBag,
  ModelPicker,
  Sources,
  VoiceWave,
  FeedbackBar,
  DotField,
  Orbit,
  Sparkles,
  VoiceRecorder,
  GenerationCard,
  LiveCaptions,
  ContactCard,
  TeamCard,
  IdBadge,
  BookingCard,
  GoalStat,
  CompareStat,
  MetricTabs,
  ContributionGraph,
  SlopeChart,
  BumpChart,
  HistogramChart,
  DatePicker,
  DateRangePicker,
  TimePicker,
  HalfStarRating,
  EmojiReactionPicker,
  Combobox,
  RadioCards,
  SwitchGroup,
  InlineEdit,
  Spinner,
  LoadingDots,
  Badge,
  Chip,
  Testimonial,
  Review,
  RatingSummary,
  ProductCard,
  EventTicket,
} from "@ashutoshswamy/smoui";
import { ApprovalDemo, PlanDemo, TraceDemo, SubagentDemo, TerminalDemo, DiffCardDemo, MemoryDemo, StatusDemo, RunDemo, ErrorCardDemo, AgentPickerDemo, BranchDemo, CitationDemo, CostDemo, QuestionDemo } from "../components/agent-demos";
import { ButtonDemo, ButtonGroupDemo, InputDemo, TextareaDemo, FieldDemo, NativeSelectDemo, RadioGroupDemo, ToggleButtonDemo, ToggleGroupDemo, CardPartsDemo, SeparatorDemo, ScrollAreaDemo, CollapsibleDemo, ItemDemo, TableDemo, KbdDemo, AlertDemo, ToasterDemo } from "../components/primitives-demos";
import { contributions, latencies } from "./batch-data";

interface Prop {
  name: string;
  type: string;
  default?: string;
  description: string;
}

type Category = "Buttons" | "Inputs" | "Navigation" | "Cards" | "Pricing" | "Charts" | "Overlays" | "Layout" | "Data" | "Auth" | "Finance" | "Media" | "Text" | "AI" | "Effects" | "Feedback";

export interface Entry {
  slug: string;
  category: Category;
  name: string;
  description: string;
  demo: ReactNode;
  code: string;
  props: Prop[];
}

const monthly = [
  { label: "Jan", value: 1240 }, { label: "Feb", value: 1810 }, { label: "Mar", value: 1520 }, { label: "Apr", value: 2290 },
  { label: "May", value: 2050 }, { label: "Jun", value: 2780 }, { label: "Jul", value: 3340 },
];

const heat = Array.from({ length: 140 }, (_, i) => { const w = Math.floor(i / 7), d = i % 7; return Math.max(0, Math.round(((Math.sin(w * 1.3 + d * 0.7) + 1) * 3 + ((i * 37) % 5)) * (d === 0 || d === 6 ? 0.4 : 1)) - 2); });

const panel = "rounded-[20px] bg-bg p-7";
const sampleProductImages = ["#bfc9be", "#d6b8a4", "#9eacb9"].map((color, i) => ({
  src: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#eeece7"/><rect x="92" y="48" width="216" height="304" rx="13" fill="${color}"/><path d="M108 48v304" stroke="#ffffff" stroke-opacity=".45" stroke-width="3"/><circle cx="200" cy="195" r="22" fill="#ffffff" fill-opacity=".35"/></svg>`)}`,
  alt: `Sample notebook, view ${i + 1}`,
}));
const iw = { width: 22, height: 22, strokeWidth: 1.6 };

const stackCards = [
  ["Brief", "Define the one moment worth animating."],
  ["Block", "Lay out the static state first."],
  ["Move", "Add motion that carries meaning."],
  ["Ship", "Respect reduced motion, then release."],
];

export const registry: Entry[] = [
  {
    slug: "style-provider",
    category: "Layout",
    name: "StyleProvider",
    description: "Gives every component inside it one named style, so buttons, fields, cards and menus always match.",
    demo: <StyleProviderDemo />,
    code: `import { Button, Input, StyleProvider } from "@ashutoshswamy/smoui";

<StyleProvider name="outline">
  <Input placeholder="name@company.com" />
  <Button>Subscribe</Button>
</StyleProvider>`,
    props: [
      { name: "name", type: "\"soft\" | \"outline\" | \"raised\" | \"round\" | \"sharp\"", description: "The style. Providers can be nested." },
      { name: "children", type: "ReactNode", description: "Everything that takes on the style, including menus and dialogs it opens." },
    ],
  },
  {
    slug: "select",
    category: "Inputs",
    name: "Select",
    description: "A select with its own menu, the same shape as Input. Icons in options, type to find, and nothing clips it.",
    demo: <SelectDemo />,
    code: `import { Select } from "@ashutoshswamy/smoui";

<Select
  aria-label="Office"
  placeholder="Choose an office"
  options={[
    { value: "ber", label: "Berlin" },
    { value: "blr", label: "Bengaluru" },
  ]}
/>`,
    props: [
      { name: "options", type: "SelectOption[]", description: "value, label, and optional media and disabled." },
      { name: "value / defaultValue", type: "string", description: "Controlled or initial value." },
      { name: "onChange", type: "(value: string) => void", description: "Called with the new value." },
      { name: "placeholder", type: "string", default: "\"Select\"", description: "Shown until something is chosen." },
      { name: "disabled", type: "boolean", default: "false", description: "Turns the control off." },
      { name: "name", type: "string", description: "Form field name." },
      { name: "aria-label", type: "string", description: "Accessible name when there is no Field around it." },
      { name: "className", type: "string", description: "Class on the outer element." },
    ],
  },
  {
    slug: "slider",
    category: "Inputs",
    name: "Slider",
    description: "The everyday slider: label, value and track, on a native range input.",
    demo: <SliderDemo />,
    code: `import { Slider } from "@ashutoshswamy/smoui";

<Slider label="Opacity" defaultValue={60} format={(v) => \`\${v}%\`} />`,
    props: [
      { name: "label", type: "string", description: "Accessible name, shown above the track." },
      { name: "hideLabel", type: "boolean", default: "false", description: "Hides the label and value row." },
      { name: "value / defaultValue", type: "number", description: "Controlled or initial value." },
      { name: "min / max / step", type: "number", default: "0 / 100 / 1", description: "Range and step." },
      { name: "onChange", type: "(value: number) => void", description: "Called on every change." },
      { name: "format", type: "(value: number) => string", description: "Text for the value." },
      { name: "...props", type: "input props", description: "Any other native input prop, and a ref." },
    ],
  },
  {
    slug: "menubar",
    category: "Navigation",
    name: "Menubar",
    description: "The menu row of a desktop app. With one menu open, moving across the bar opens the next.",
    demo: <MenubarDemo />,
    code: `import { Menubar } from "@ashutoshswamy/smoui";

<Menubar
  label="Editor"
  menus={[
    { label: "File", items: [{ id: "new", label: "New file", shortcut: "⌘N" }] },
    { label: "Edit", items: [{ id: "undo", label: "Undo", shortcut: "⌘Z" }] },
  ]}
/>`,
    props: [
      { name: "menus", type: "MenubarMenu[]", description: "A label and Dropdown items for each menu." },
      { name: "onSelect", type: "(id: string) => void", description: "Called with the chosen item's id." },
      { name: "label", type: "string", description: "Accessible name." },
      { name: "className", type: "string", description: "Class on the outer element." },
    ],
  },
  {
    slug: "input-group",
    category: "Inputs",
    name: "InputGroup",
    description: "Joins fields and buttons into one control.",
    demo: <InputGroupDemo />,
    code: `import { Button, Input, InputGroup } from "@ashutoshswamy/smoui";

<InputGroup label="Invite by email">
  <Input type="email" aria-label="Email address" />
  <Button>Invite</Button>
</InputGroup>`,
    props: [
      { name: "children", type: "elements", description: "Input, NativeSelect, Button or anything that takes a style prop." },
      { name: "label", type: "string", description: "Accessible name of the group." },
      { name: "className", type: "string", description: "Class on the outer element." },
    ],
  },
  {
    slug: "file-input",
    category: "Inputs",
    name: "FileInput",
    description: "The browser's file picker in the shape of the other fields. For previews and progress, use FileDrop.",
    demo: <FileInputDemo />,
    code: `import { Field, FileInput } from "@ashutoshswamy/smoui";

<Field label="Contract" hint="PDF only.">
  <FileInput accept="application/pdf" />
</Field>`,
    props: [
      { name: "buttonLabel", type: "ReactNode", default: "\"Choose file\"", description: "Text on the button." },
      { name: "placeholder", type: "string", default: "\"No file chosen\"", description: "Shown until something is chosen." },
      { name: "...props", type: "input props", description: "accept, multiple, onChange and any other native prop, and a ref." },
    ],
  },
  {
    slug: "checkbox-group",
    category: "Inputs",
    name: "CheckboxGroup",
    description: "Pick any number from a short list. Native checkboxes underneath.",
    demo: <CheckboxGroupDemo />,
    code: `import { CheckboxGroup } from "@ashutoshswamy/smoui";

<CheckboxGroup
  label="Notify me about"
  defaultValue={["replies"]}
  options={[
    { value: "replies", label: "Replies" },
    { value: "mentions", label: "Mentions" },
  ]}
/>`,
    props: [
      { name: "options", type: "CheckboxGroupOption[]", description: "value, label, and optional description and disabled." },
      { name: "label", type: "string", description: "Accessible name of the group." },
      { name: "value / defaultValue", type: "string[]", description: "Controlled or initial value." },
      { name: "onChange", type: "(value: string[]) => void", description: "Called with every ticked value." },
      { name: "name", type: "string", description: "Form field name." },
      { name: "className", type: "string", description: "Class on the outer element." },
    ],
  },
  {
    slug: "swatch-picker",
    category: "Inputs",
    name: "SwatchPicker",
    description: "One colour from a fixed set. The chosen swatch shrinks inside a ring of its own colour.",
    demo: <SwatchPickerDemo />,
    code: `import { SwatchPicker } from "@ashutoshswamy/smoui";

<SwatchPicker
  label="Label colour"
  swatches={[
    { color: "#d64545", name: "Red" },
    { color: "#2f9e5f", name: "Green" },
  ]}
/>`,
    props: [
      { name: "swatches", type: "Swatch[]", description: "A CSS color and a name for each." },
      { name: "label", type: "string", description: "Accessible name of the group." },
      { name: "value / defaultValue", type: "string", description: "Controlled or initial value." },
      { name: "onChange", type: "(color: string) => void", description: "Called with the chosen colour." },
      { name: "name", type: "string", description: "Form field name." },
      { name: "className", type: "string", description: "Class on the outer element." },
    ],
  },
  {
    slug: "toolbar",
    category: "Buttons",
    name: "Toolbar",
    description: "A strip of buttons that counts as one Tab stop. Arrow keys move inside it.",
    demo: <ToolbarDemo />,
    code: `import { Button, Toolbar, ToggleButton } from "@ashutoshswamy/smoui";

<Toolbar label="Formatting">
  <ToggleButton>Bold</ToggleButton>
  <ToggleButton>Italic</ToggleButton>
  <Button size="sm">Publish</Button>
</Toolbar>`,
    props: [
      { name: "label", type: "string", description: "Accessible name." },
      { name: "children", type: "ReactNode", description: "Buttons, toggles, links and separators." },
      { name: "...props", type: "div props", description: "Any native div prop." },
    ],
  },
  {
    slug: "aspect-ratio",
    category: "Layout",
    name: "AspectRatio",
    description: "Holds a shape while its image, video or map loads, so the page never jumps.",
    demo: <AspectRatioDemo />,
    code: `import { AspectRatio } from "@ashutoshswamy/smoui";

<AspectRatio ratio={16 / 9}>
  <img src="/photo.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
</AspectRatio>`,
    props: [
      { name: "ratio", type: "number", default: "16 / 9", description: "Width divided by height." },
      { name: "...props", type: "div props", description: "Any native div prop." },
    ],
  },
  {
    slug: "page-header",
    category: "Layout",
    name: "PageHeader",
    description: "The top of a screen: title, description and actions that wrap when there is no room.",
    demo: <PageHeaderDemo />,
    code: `import { Button, PageHeader } from "@ashutoshswamy/smoui";

<PageHeader
  title="Deployments"
  description="Every build that reached production."
  actions={<Button>Deploy</Button>}
/>`,
    props: [
      { name: "title", type: "ReactNode", description: "The heading." },
      { name: "description", type: "ReactNode", description: "One line under it." },
      { name: "before", type: "ReactNode", description: "Above the title, such as Breadcrumbs." },
      { name: "actions", type: "ReactNode", description: "Buttons on the right." },
      { name: "level", type: "1 | 2 | 3", default: "1", description: "Heading level." },
      { name: "className", type: "string", description: "Class on the outer element." },
    ],
  },
  {
    slug: "fieldset",
    category: "Inputs",
    name: "Fieldset",
    description: "A titled group of fields. Disable it and every control inside is disabled too.",
    demo: <FieldsetDemo />,
    code: `import { Field, Fieldset, Input } from "@ashutoshswamy/smoui";

<Fieldset legend="Shipping address" description="Where we send the order.">
  <Field label="Street"><Input /></Field>
  <Field label="City"><Input /></Field>
</Fieldset>`,
    props: [
      { name: "legend", type: "ReactNode", description: "Title of the group." },
      { name: "description", type: "ReactNode", description: "Text under the title, announced with it." },
      { name: "...props", type: "fieldset props", description: "disabled and any other native prop." },
    ],
  },
  {
    slug: "status-dot",
    category: "Feedback",
    name: "StatusDot",
    description: "A coloured dot with its state written next to it, and a ripple for things happening now.",
    demo: <StatusDotDemo />,
    code: `import { StatusDot } from "@ashutoshswamy/smoui";

<StatusDot tone="positive" live>Accepting orders</StatusDot>`,
    props: [
      { name: "children", type: "ReactNode", description: "The state in words." },
      { name: "tone", type: "\"neutral\" | \"accent\" | \"positive\" | \"warning\" | \"negative\"", default: "\"neutral\"", description: "Colour of the dot." },
      { name: "live", type: "boolean", default: "false", description: "Adds a slow ripple." },
      { name: "className", type: "string", description: "Class on the outer element." },
    ],
  },
  {
    slug: "button",
    category: "Buttons",
    name: "Button",
    description: "The everyday button. Four looks, four sizes, a loading state that keeps its width, and a link form.",
    demo: <ButtonDemo />,
    code: `import { Button } from "@ashutoshswamy/smoui";

<Button onClick={save}>Save changes</Button>
<Button variant="secondary">Preview</Button>
<Button variant="danger" loading>Delete</Button>
<Button variant="ghost" href="/docs">Read the docs</Button>`,
    props: [
      { name: "variant", type: "\"primary\" | \"secondary\" | \"ghost\" | \"danger\"", default: "\"primary\"", description: "Look." },
      { name: "size", type: "\"sm\" | \"md\" | \"lg\" | \"icon\"", default: "\"md\"", description: "Height. icon is a 40px square and needs an aria-label." },
      { name: "loading", type: "boolean", default: "false", description: "Spinner in place of the label. Blocks presses." },
      { name: "href", type: "string", description: "Renders a link." },
      { name: "...props", type: "button props", description: "Any native button prop, and a ref." },
    ],
  },
  {
    slug: "button-group",
    category: "Buttons",
    name: "ButtonGroup",
    description: "Joins related buttons into one shape. Outer corners stay round and inner corners tighten.",
    demo: <ButtonGroupDemo />,
    code: `import { ButtonGroup, Button } from "@ashutoshswamy/smoui";

<ButtonGroup label="History">
  <Button variant="secondary">Undo</Button>
  <Button variant="secondary">Redo</Button>
</ButtonGroup>`,
    props: [
      { name: "children", type: "ReactElement[]", description: "Buttons, or anything that accepts a style prop." },
      { name: "label", type: "string", description: "Accessible name of the group." },
      { name: "orientation", type: "\"horizontal\" | \"vertical\"", default: "\"horizontal\"", description: "Direction." },
      { name: "className", type: "string", description: "Class on the outer element." },
    ],
  },
  {
    slug: "input",
    category: "Inputs",
    name: "Input",
    description: "A plain text field with room for an icon, prefix or key hint at either end.",
    demo: <InputDemo />,
    code: `import { Input } from "@ashutoshswamy/smoui";

<Input type="email" placeholder="name@company.com" />
<Input before="https://" placeholder="your-site.com" />`,
    props: [
      { name: "before", type: "ReactNode", description: "Content inside the field, before the text." },
      { name: "after", type: "ReactNode", description: "Content inside the field, after the text." },
      { name: "aria-invalid", type: "boolean", description: "Tints the field red." },
      { name: "...props", type: "input props", description: "Any native input prop, and a ref." },
    ],
  },
  {
    slug: "textarea",
    category: "Inputs",
    name: "Textarea",
    description: "A multi-line field that grows as you type, then scrolls when it reaches its limit.",
    demo: <TextareaDemo />,
    code: `import { Textarea } from "@ashutoshswamy/smoui";

<Textarea placeholder="Notes" minRows={3} maxRows={8} />`,
    props: [
      { name: "minRows", type: "number", default: "3", description: "Rows shown when empty." },
      { name: "maxRows", type: "number", default: "10", description: "Rows before it scrolls." },
      { name: "...props", type: "textarea props", description: "Any native textarea prop, and a ref." },
    ],
  },
  {
    slug: "field",
    category: "Inputs",
    name: "Field",
    description: "Label, control, and hint or error, wired together for screen readers without any ids from you.",
    demo: <FieldDemo />,
    code: `import { Field, Input } from "@ashutoshswamy/smoui";

<Field label="Work email" hint="We send the receipt here." error={error}>
  <Input type="email" />
</Field>`,
    props: [
      { name: "label", type: "ReactNode", description: "Visible label, linked to the control." },
      { name: "children", type: "ReactElement", description: "One control that accepts id and aria props." },
      { name: "hint", type: "ReactNode", description: "Help under the control." },
      { name: "error", type: "ReactNode", description: "Replaces the hint and marks the control invalid." },
      { name: "required", type: "boolean", description: "Adds an asterisk and sets required on the control." },
      { name: "className", type: "string", description: "Class on the outer element." },
    ],
  },
  {
    slug: "native-select",
    category: "Inputs",
    name: "NativeSelect",
    description: "The browser's own select, styled to match. Phones open their system picker.",
    demo: <NativeSelectDemo />,
    code: `import { NativeSelect } from "@ashutoshswamy/smoui";

<NativeSelect defaultValue="eu" aria-label="Region">
  <option value="us">United States</option>
  <option value="eu">Europe</option>
</NativeSelect>`,
    props: [
      { name: "children", type: "option elements", description: "Options and optgroups." },
      { name: "...props", type: "select props", description: "Any native select prop, and a ref." },
    ],
  },
  {
    slug: "radio-group",
    category: "Inputs",
    name: "RadioGroup",
    description: "Plain radio buttons on native inputs. The dot pops in on a spring.",
    demo: <RadioGroupDemo />,
    code: `import { RadioGroup } from "@ashutoshswamy/smoui";

<RadioGroup
  label="Email frequency"
  defaultValue="weekly"
  options={[
    { value: "all", label: "Everything" },
    { value: "weekly", label: "Weekly summary", description: "One email on Monday" },
  ]}
/>`,
    props: [
      { name: "options", type: "RadioGroupOption[]", description: "value, label, optional description and disabled." },
      { name: "label", type: "string", description: "Accessible name of the group." },
      { name: "value / defaultValue", type: "string", description: "Controlled or initial value." },
      { name: "onChange", type: "(value: string) => void", description: "Called on selection." },
      { name: "name", type: "string", description: "Form field name." },
      { name: "className", type: "string", description: "Class on the outer element." },
    ],
  },
  {
    slug: "toggle-button",
    category: "Buttons",
    name: "ToggleButton",
    description: "A button that stays down, such as bold, mute or pin.",
    demo: <ToggleButtonDemo />,
    code: `import { ToggleButton } from "@ashutoshswamy/smoui";

<ToggleButton defaultPressed onChange={setFollowing}>Follow</ToggleButton>`,
    props: [
      { name: "pressed / defaultPressed", type: "boolean", description: "Controlled or initial state." },
      { name: "onChange", type: "(pressed: boolean) => void", description: "Called when it flips." },
      { name: "...props", type: "button props", description: "Any native button prop, and a ref." },
    ],
  },
  {
    slug: "toggle-group",
    category: "Buttons",
    name: "ToggleGroup",
    description: "A joined row of toggle buttons. Any number can be on, or one at a time.",
    demo: <ToggleGroupDemo />,
    code: `import { ToggleGroup } from "@ashutoshswamy/smoui";

<ToggleGroup
  label="Text style"
  defaultValue={["bold"]}
  items={[
    { value: "bold", content: "Bold" },
    { value: "italic", content: "Italic" },
  ]}
/>`,
    props: [
      { name: "items", type: "ToggleGroupItem[]", description: "value, content, optional label and disabled." },
      { name: "label", type: "string", description: "Accessible name of the group." },
      { name: "type", type: "\"single\" | \"multiple\"", default: "\"multiple\"", description: "How many can be on." },
      { name: "value / defaultValue", type: "string[]", description: "Controlled or initial values." },
      { name: "onChange", type: "(value: string[]) => void", description: "Called with every value that is on." },
      { name: "className", type: "string", description: "Class on the outer element." },
    ],
  },
  {
    slug: "card",
    category: "Layout",
    name: "Card",
    description: "A flat panel composed from a header, title, description, content and footer.",
    demo: <CardPartsDemo />,
    code: `import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Input } from "@ashutoshswamy/smoui";

<Card>
  <CardHeader>
    <CardTitle>Invite your team</CardTitle>
    <CardDescription>They get access as soon as they accept.</CardDescription>
  </CardHeader>
  <CardContent><Input type="email" aria-label="Email address" /></CardContent>
  <CardFooter><Button>Send invite</Button></CardFooter>
</Card>`,
    props: [
      { name: "...props", type: "div props", description: "Every part takes native props. CardTitle is an h3 and CardDescription a p." },
    ],
  },
  {
    slug: "separator",
    category: "Layout",
    name: "Separator",
    description: "A thin rule between two groups, with optional text in the middle.",
    demo: <SeparatorDemo />,
    code: `import { Separator } from "@ashutoshswamy/smoui";

<Separator>or</Separator>`,
    props: [
      { name: "orientation", type: "\"horizontal\" | \"vertical\"", default: "\"horizontal\"", description: "Direction. A vertical one fills the height of its row." },
      { name: "children", type: "ReactNode", description: "Text in the middle of a horizontal rule." },
      { name: "className", type: "string", description: "Class on the outer element." },
    ],
  },
  {
    slug: "scroll-area",
    category: "Layout",
    name: "ScrollArea",
    description: "Native scrolling with edges that fade only while there is more to see.",
    demo: <ScrollAreaDemo />,
    code: `import { ScrollArea } from "@ashutoshswamy/smoui";

<ScrollArea label="Notes" maxHeight={120}>
  <p>A long list or a long text goes here. The bottom edge fades until you reach the end of it.</p>
</ScrollArea>`,
    props: [
      { name: "label", type: "string", description: "Accessible name of the region." },
      { name: "maxHeight", type: "number | string", default: "240", description: "Tallest it gets before it scrolls." },
      { name: "fade", type: "number", default: "28", description: "Depth of the edge fade in px." },
      { name: "className", type: "string", description: "Class on the outer element." },
    ],
  },
  {
    slug: "collapsible",
    category: "Layout",
    name: "Collapsible",
    description: "One section that folds away. For a stack of them, use Accordion.",
    demo: <CollapsibleDemo />,
    code: `import { Collapsible } from "@ashutoshswamy/smoui";

<Collapsible trigger="Advanced settings">
  Requests time out after 30 seconds.
</Collapsible>`,
    props: [
      { name: "trigger", type: "ReactNode", description: "Content of the button." },
      { name: "open / defaultOpen", type: "boolean", description: "Controlled or initial state." },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when it opens or closes." },
      { name: "className", type: "string", description: "Class on the outer element." },
    ],
  },
  {
    slug: "item",
    category: "Data",
    name: "Item",
    description: "The row most lists are made of: media, title, description and an action. Can be a link or a button.",
    demo: <ItemDemo />,
    code: `import { Item, Toggle } from "@ashutoshswamy/smoui";

<Item title="Public profile" description="Anyone with the link can see it" action={<Toggle label="Public profile" />} />`,
    props: [
      { name: "title", type: "ReactNode", description: "First line." },
      { name: "description", type: "ReactNode", description: "Second line." },
      { name: "media", type: "ReactNode", description: "Leading icon, avatar or thumbnail." },
      { name: "action", type: "ReactNode", description: "Trailing control, separately clickable." },
      { name: "href", type: "string", description: "Makes the row a link." },
      { name: "onClick", type: "() => void", description: "Makes the row a button." },
      { name: "className", type: "string", description: "Class on the outer element." },
    ],
  },
  {
    slug: "table",
    category: "Data",
    name: "Table",
    description: "Table parts for your own markup, with a filled header and rows that light up. For sorting and selection, use DataTable.",
    demo: <TableDemo />,
    code: `import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@ashutoshswamy/smoui";

<Table>
  <TableHeader>
    <TableRow><TableHead>Branch</TableHead><TableHead>Status</TableHead></TableRow>
  </TableHeader>
  <TableBody>
    <TableRow><TableCell>main</TableCell><TableCell>Deployed</TableCell></TableRow>
  </TableBody>
</Table>`,
    props: [
      { name: "selected", type: "boolean", description: "On TableRow: keeps the row filled." },
      { name: "...props", type: "table props", description: "Every part takes its element's native props. TableCaption is also available." },
    ],
  },
  {
    slug: "kbd",
    category: "Text",
    name: "Kbd",
    description: "Keycaps for a shortcut.",
    demo: <KbdDemo />,
    code: `import { Kbd } from "@ashutoshswamy/smoui";

<Kbd keys={["⌘", "K"]} />`,
    props: [
      { name: "keys", type: "ReactNode | ReactNode[]", description: "One key, or several pressed together." },
      { name: "className", type: "string", description: "Class on the outer element." },
    ],
  },
  {
    slug: "alert",
    category: "Feedback",
    name: "Alert",
    description: "A message that stays on the page beside what it is about, with an optional action and close button.",
    demo: <AlertDemo />,
    code: `import { Alert } from "@ashutoshswamy/smoui";

<Alert tone="warning" title="Your card expires this month">
  Update it to keep your plan.
</Alert>`,
    props: [
      { name: "title", type: "ReactNode", description: "The message." },
      { name: "children", type: "ReactNode", description: "Detail under the title." },
      { name: "tone", type: "\"info\" | \"positive\" | \"warning\" | \"negative\"", default: "\"info\"", description: "Colour and icon. Warning and negative are announced at once." },
      { name: "icon", type: "IconName", description: "Replaces the tone's icon." },
      { name: "action", type: "ReactNode", description: "Button or link under the text." },
      { name: "onDismiss", type: "() => void", description: "Adds a close button. Runs after the alert has folded away." },
      { name: "className", type: "string", description: "Class on the outer element." },
    ],
  },
  {
    slug: "toaster",
    category: "Feedback",
    name: "Toaster",
    description: "Short messages that come and go. Mount one Toaster, then call toast from anywhere. Hover pauses, a flick dismisses.",
    demo: <ToasterDemo />,
    code: `import { Button, Toaster, toast } from "@ashutoshswamy/smoui";

<Button onClick={() => toast.success("Changes saved")}>Save</Button>
<Toaster />`,
    props: [
      { name: "position", type: "\"bottom-right\" | \"bottom-center\" | \"top-right\" | \"top-center\"", default: "\"bottom-right\"", description: "Where toasts appear." },
      { name: "limit", type: "number", default: "4", description: "Most toasts shown at once." },
      { name: "toast(title, options)", type: "(title, options?) => string", description: "Shows a toast and returns its id. Also toast.success, toast.error and toast.dismiss(id)." },
      { name: "toast.promise(work, text)", type: "(promise, { loading, success, error }) => promise", description: "One toast that follows a promise." },
      { name: "options", type: "ToastOptions", description: "description, duration, action and id." },
    ],
  },
  {
    slug: "date-picker", category: "Inputs", name: "DatePicker",
    description: "A date field that reads like a label on a value, with a round calendar button and a clear button.",
    demo: <div className="w-64"><DatePicker label="Due date" /></div>,
    code: `import { DatePicker } from "@ashutoshswamy/smoui";

<DatePicker label="Due date" onChange={setDate} />`,
    props: [
      { name: "label", type: "string", description: "Visible and accessible field name." },
      { name: "value / defaultValue", type: "Date | null", description: "Controlled or initial date." },
      { name: "onChange", type: "(date: Date) => void", description: "Called when a day is picked." },
      { name: "min / max", type: "Date", description: "Allowed date bounds." },
      { name: "locale", type: "string", default: '"en-US"', description: "Date format and calendar language." },
    ],
  },
  {
    slug: "date-range-picker", category: "Inputs", name: "DateRangePicker",
    description: "Two presses make a range. The field shows both days with the number of nights between them.",
    demo: <div className="w-80"><DateRangePicker label="Travel dates" /></div>,
    code: `import { DateRangePicker } from "@ashutoshswamy/smoui";

<DateRangePicker label="Travel dates" onChange={setDates} />`,
    props: [
      { name: "label", type: "string", description: "Visible and accessible field name." },
      { name: "value / defaultValue", type: "{ from: Date | null; to: Date | null }", description: "Controlled or initial range." },
      { name: "onChange", type: "(range: DateRange) => void", description: "Called after each endpoint is picked." },
      { name: "min / max", type: "Date", description: "Allowed date bounds." },
      { name: "locale", type: "string", default: '"en-US"', description: "Date format and calendar language." },
    ],
  },
  {
    slug: "time-picker", category: "Inputs", name: "TimePicker",
    description: "Two wheels set one time. A large readout follows them as you spin, and Now jumps both to the current minute.",
    demo: <TimePicker label="Start time" hour12 />,
    code: `import { TimePicker } from "@ashutoshswamy/smoui";

<TimePicker label="Start time" defaultValue="09:30" onChange={setTime} />`,
    props: [
      { name: "hour12", type: 'boolean', description: "Show the readout as 9:30 AM. The value stays HH:mm." },
      { name: "label", type: "string", description: "Visible name for the two-wheel group." },
      { name: "defaultValue", type: "string", default: '"09:00"', description: "Initial 24-hour HH:mm time." },
      { name: "onChange", type: "(time: string) => void", description: "Emits HH:mm as either wheel moves." },
    ],
  },
  {
    slug: "half-star-rating", category: "Inputs", name: "HalfStarRating",
    description: "Half-star ratings. Point at the left half of a star for a half, the right for a whole; stars ripple up to your choice when you press.",
    demo: <HalfStarRating defaultValue={3.5} showValue size={32} />,
    code: `import { HalfStarRating } from "@ashutoshswamy/smoui";

<HalfStarRating defaultValue={3.5} onChange={setRating} />`,
    props: [
      { name: "showValue", type: 'boolean', description: "Show the number beside the stars, rolling as it changes." },
      { name: "value / defaultValue", type: "number", default: "0", description: "Controlled or initial half-step rating." },
      { name: "onChange", type: "(value: number) => void", description: "Called on selection." },
      { name: "count", type: "number", default: "5", description: "Maximum stars." },
      { name: "size", type: "number", default: "28", description: "Star size in px." },
      { name: "label", type: "string", default: '"Rating"', description: "Accessible slider name." },
    ],
  },
  {
    slug: "emoji-reaction-picker", category: "Inputs", name: "EmojiReactionPicker",
    description: "Reactions that swell toward your pointer like a dock, with the name above the nearest. Pressing one releases a small burst; pressing it again clears it.",
    demo: <EmojiReactionPicker />,
    code: `import { EmojiReactionPicker } from "@ashutoshswamy/smoui";

<EmojiReactionPicker onChange={setReaction} />`,
    props: [
      { name: "reactions", type: "{ emoji: string; label: string }[]", description: "Choices; defaults to five common reactions." },
      { name: "value / defaultValue", type: "string | null", description: "Controlled or initial emoji." },
      { name: "onChange", type: "(emoji: string | null) => void", description: "Selection or clear." },
      { name: "label", type: "string", default: '"Reaction"', description: "Accessible group name." },
    ],
  },
  {
    slug: "combobox", category: "Inputs", name: "Combobox",
    description: "Type to narrow, arrows to move, Enter to choose. Matched text is bold, rows can carry a second line, the chosen row has a tick, and a clear button resets it.",
    demo: <div className="w-64"><Combobox label="City" options={[{ value: "berlin", label: "Berlin", description: "Germany" }, { value: "mumbai", label: "Mumbai", description: "India" }, { value: "oslo", label: "Oslo", description: "Norway" }, { value: "seoul", label: "Seoul", description: "South Korea" }, { value: "lagos", label: "Lagos", description: "Nigeria" }]} defaultValue="oslo" /></div>,
    code: `import { Combobox } from "@ashutoshswamy/smoui";

<Combobox label="City" options={[{ value: "berlin", label: "Berlin" }, { value: "mumbai", label: "Mumbai" }]} onChange={setCity} />`,
    props: [
      { name: "options[].description", type: 'string', description: "A second line under the label, searched too." },
      { name: "options", type: "{ value: string; label: string }[]", description: "Searchable choices." },
      { name: "label", type: "string", description: "Visible and accessible field name." },
      { name: "value / defaultValue", type: "string", description: "Controlled or initial option value." },
      { name: "onChange", type: "(value: string) => void", description: "Called when a result is picked." },
      { name: "placeholder", type: "string", default: '"Search"', description: "Empty-field prompt." },
    ],
  },
  {
    slug: "radio-cards", category: "Inputs", name: "RadioCards",
    description: "Single-choice cards. One tinted pill slides to the card you pick while its round marker fills and ticks. Optional icon, meta text and columns.",
    demo: <div className="w-80"><RadioCards label="Delivery" defaultValue="express" options={[{ value: "standard", label: "Standard", description: "Arrives in 3 to 5 days", meta: "Free", icon: "inbox" }, { value: "express", label: "Express", description: "Arrives tomorrow", meta: "$9", icon: "bolt" }, { value: "pickup", label: "Pickup", description: "From the nearest store", meta: "Free", icon: "mapPin" }]} /></div>,
    code: `import { RadioCards } from "@ashutoshswamy/smoui";

<RadioCards label="Delivery" options={[{ value: "standard", label: "Standard" }, { value: "express", label: "Express" }]} onChange={setDelivery} />`,
    props: [
      { name: "columns", type: '1 | 2 | 3', description: "Cards per row. Default 1." },
      { name: "options[].icon / meta", type: 'IconName / string', description: "A leading icon and right-hand text such as a price." },
      { name: "options", type: "{ value: string; label: string; description?: string; disabled?: boolean }[]", description: "Choices." },
      { name: "label", type: "string", description: "Accessible group name." },
      { name: "value / defaultValue", type: "string", description: "Controlled or initial option value." },
      { name: "onChange", type: "(value: string) => void", description: "Called on selection." },
    ],
  },
  {
    slug: "switch-group", category: "Inputs", name: "SwitchGroup",
    description: "Related switches as one panel. A row tints while on, the header counts how many are on and flips every switch at once.",
    demo: <div className="w-96 max-w-full"><SwitchGroup label="Notifications" items={[{ value: "email", label: "Email", description: "Updates in your inbox", icon: "envelope" }, { value: "push", label: "Push", description: "Alerts on this device", icon: "bell" }, { value: "sms", label: "Text message", description: "Only for urgent issues", icon: "phone" }]} defaultValue={["email"]} /></div>,
    code: `import { SwitchGroup } from "@ashutoshswamy/smoui";

<SwitchGroup label="Notifications" items={[{ value: "email", label: "Email" }, { value: "push", label: "Push" }]} onChange={setChannels} />`,
    props: [
      { name: "items[].icon", type: 'IconName', description: "A leading icon on the row." },
      { name: "items", type: "{ value: string; label: string; description?: string }[]", description: "Switches in the group." },
      { name: "label", type: "string", description: "Visible group name." },
      { name: "value / defaultValue", type: "string[]", description: "Controlled or initial enabled values." },
      { name: "onChange", type: "(value: string[]) => void", description: "Called when any switch changes." },
    ],
  },
  {
    slug: "rich-text-toolbar", category: "Inputs", name: "RichTextToolbar",
    description: "Format actions over a selection. The bar springs up from the middle of what you selected, a nub points at it, each button shows whether its format is on, and it flips below when there is no room above.",
    demo: <RichTextToolbarDemo />,
    code: `import { useRef } from "react";
import { RichTextToolbar } from "@ashutoshswamy/smoui";

function Editor() {
  const editor = useRef<HTMLDivElement>(null);
  return <>
    <div ref={editor} contentEditable suppressContentEditableWarning>Highlight text to format it.</div>
    <RichTextToolbar editorRef={editor} />
  </>;
}`,
    props: [
      { name: "editorRef", type: "RefObject<HTMLElement | null>", description: "The contenteditable element containing the selection." },
      { name: "onFormat", type: '(format: "bold" | "italic" | "underline") => void', description: "Optional command handler; otherwise uses browser formatting." },
    ],
  },
  {
    slug: "inline-edit", category: "Inputs", name: "InlineEdit",
    description: "Text that edits in place. A pencil on hover, a field of the same size and type when you press, a tick and cross beside it, and a flash when it saves.",
    demo: <InlineEdit label="Project name" defaultValue="Motion studies" />,
    code: `import { InlineEdit } from "@ashutoshswamy/smoui";

<InlineEdit label="Project name" defaultValue="Motion studies" onChange={setName} />`,
    props: [
      { name: "validate", type: '(value: string) => string | undefined', description: "Return a message to refuse the edit; the field stays open and shakes." },
      { name: "label", type: "string", description: "Accessible edit name." },
      { name: "value / defaultValue", type: "string", description: "Controlled or initial text." },
      { name: "onChange", type: "(value: string) => void", description: "Called when nonempty edited text is saved." },
      { name: "placeholder", type: "string", default: '"Add text"', description: "Shown when value is empty." },
    ],
  },
  {
    slug: "progress-bar",
    category: "Effects",
    name: "ProgressBar",
    description: "Progress that moves like it means it: the fill springs to its value with a light travelling along it, turns green with a tick when done, and without a value becomes a sweeping segment.",
    demo: <ProgressBarDemo />,
    code: `import { ProgressBar } from "@ashutoshswamy/smoui";

<ProgressBar value={64} label="Upload progress" />`,
    props: [
      { name: "showValue", type: 'boolean', description: "Show the label and a rolling percentage above the bar." },
      { name: "value", type: 'number | undefined', description: "Leave out for an indeterminate bar." },
      { name: "value", type: "number", description: "Current progress, clamped to 0 through max." },
      { name: "max", type: "number", default: "100", description: "End of the range." },
      { name: "label", type: "string", default: '"Progress"', description: "Accessible name." },
      { name: "className", type: "string", description: "Class on the track." },
    ],
  },
  {
    slug: "spinner",
    category: "Effects",
    name: "Spinner",
    description: "An arc with a fading tail chasing itself around a faint track. Built from fills and a mask, so it stays crisp at any size. Still under reduced motion.",
    demo: <Spinner size={34} />,
    code: `import { Spinner } from "@ashutoshswamy/smoui";

<Spinner label="Saving" />`,
    props: [
      { name: "size", type: "number", default: "24", description: "Diameter in px." },
      { name: "label", type: "string", default: '"Loading"', description: "Announced status." },
      { name: "className", type: "string", description: "Class on the spinner." },
    ],
  },
  {
    slug: "loading-dots",
    category: "Effects",
    name: "LoadingDots",
    description: "Three dots that swell in turn. Alone it is a loader; after a word it is a living ellipsis.",
    demo: <LoadingDots size={9} />,
    code: `import { LoadingDots } from "@ashutoshswamy/smoui";

<LoadingDots />`,
    props: [
      { name: "size", type: "number", default: "7", description: "Dot size in px." },
      { name: "className", type: "string", description: "Class on the indicator." },
    ],
  },
  {
    slug: "badge",
    category: "Cards",
    name: "Badge",
    description: "A short status label in five tones, soft or solid, with an optional icon. A number inside rolls to its new value.",
    demo: <div className="flex flex-wrap items-center justify-center gap-2"><Badge>Draft</Badge><Badge tone="accent">Review</Badge><Badge tone="positive" icon="check">Ready</Badge><Badge tone="warning">Pending</Badge><Badge tone="negative">Failed</Badge><Badge tone="accent" variant="solid">New</Badge><Badge tone="positive" size="sm">{12}</Badge></div>,
    code: `import { Badge } from "@ashutoshswamy/smoui";

<Badge tone="positive">Ready</Badge>`,
    props: [
      { name: "tone", type: '"neutral" | "accent" | "positive" | "warning" | "negative"', description: "Default neutral." },
      { name: "variant", type: '"soft" | "solid"', description: "Default soft." },
      { name: "icon / size", type: 'IconName / "sm" | "md"', description: "Leading icon and height." },
      { name: "children", type: "ReactNode", description: "Short label." },
      { name: "tone", type: '"neutral" | "accent" | "positive"', default: '"neutral"', description: "Fill and text treatment." },
      { name: "className", type: "string", description: "Class on the badge." },
    ],
  },
  {
    slug: "chip",
    category: "Inputs",
    name: "Chip",
    description: "A selectable pill. Selecting it tints it and slides a tick in at the front while the pill grows; an optional close button removes it.",
    demo: <div className="flex flex-wrap justify-center gap-2"><Chip label="Design" icon="tag" defaultSelected /><Chip label="Motion" icon="bolt" /><Chip label="Code" icon="cpuChip" /><Chip label="Archived" disabled /></div>,
    code: `import { Chip } from "@ashutoshswamy/smoui";

<Chip label="Design" defaultSelected onChange={(selected) => console.log(selected)} />`,
    props: [
      { name: "icon", type: 'IconName', description: "Leading icon, replaced by a tick when selected." },
      { name: "onRemove", type: '() => void', description: "Adds a close button." },
      { name: "label", type: "string", description: "Visible text and accessible name." },
      { name: "selected / defaultSelected", type: "boolean", description: "Controlled or initial selection." },
      { name: "onChange", type: "(selected: boolean) => void", description: "Called when pressed." },
      { name: "disabled", type: "boolean", default: "false", description: "Disables selection." },
      { name: "className", type: "string", description: "Class on the button." },
    ],
  },
  {
    slug: "notification-bell",
    category: "Buttons",
    name: "NotificationBell",
    description: "The bell that tells you something arrived: a new notification swings it from the top and sends a ring out, and the count pops in then rolls.",
    demo: <NotificationBellDemo />,
    code: `import { NotificationBell } from "@ashutoshswamy/smoui";

<NotificationBell count={4} onClick={() => openNotifications()} />`,
    props: [
      { name: "count", type: "number", default: "0", description: "Unread items. Counts above 99 show 99+." },
      { name: "onClick", type: "() => void", description: "Opens your notification UI." },
      { name: "label", type: "string", default: '"Notifications"', description: "Accessible button label." },
      { name: "className", type: "string", description: "Class on the button." },
    ],
  },
  {
    slug: "dock",
    category: "Navigation",
    name: "Dock",
    description: "Icons swell around the cursor and settle back on a spring.",
    demo: (
      <Dock
        items={[
          { label: "Home", icon: <HomeIcon {...iw} /> },
          { label: "Palette", icon: <SwatchIcon {...iw} /> },
          { label: "Music", icon: <MusicalNoteIcon {...iw} /> },
          { label: "Objects", icon: <CubeIcon {...iw} /> },
          { label: "Source", icon: <CodeBracketIcon {...iw} /> },
          { label: "Mail", icon: <EnvelopeIcon {...iw} /> },
        ]}
      />
    ),
    code: `import { Dock } from "@ashutoshswamy/smoui";
import { HomeIcon, SwatchIcon } from "@heroicons/react/24/outline";

<Dock
  items={[
    { label: "Home", icon: <HomeIcon width={22} height={22} /> },
    { label: "Palette", icon: <SwatchIcon width={22} height={22} /> },
  ]}
/>`,
    props: [
      { name: "items", type: "{ label: string; icon: ReactNode; onClick?: () => void }[]", description: "Dock entries. Label doubles as the accessible name." },
      { name: "size", type: "number", default: "48", description: "Resting icon size in px." },
      { name: "magnify", type: "number", default: "84", description: "Peak icon size under the cursor." },
      { name: "className", type: "string", description: "Class on the toolbar." },
    ],
  },
  {
    slug: "scramble-text",
    category: "Text",
    name: "ScrambleText",
    description: "Text decodes from noise into place, again on every hover.",
    demo: <ScrambleText text="Signal from noise" className="text-3xl font-semibold tracking-tight" />,
    code: `import { ScrambleText } from "@ashutoshswamy/smoui";

<ScrambleText text="Signal from noise" className="text-3xl font-semibold" />`,
    props: [
      { name: "text", type: "string", description: "Final text." },
      { name: "duration", type: "number", default: "0.9", description: "Seconds to resolve." },
      { name: "chars", type: "string", default: "A-Z 0-9 # % &", description: "Characters used as noise." },
      { name: "replayOnHover", type: "boolean", default: "true", description: "Re-run on pointer enter." },
    ],
  },
  {
    slug: "stacked-cards",
    category: "Cards",
    name: "StackedCards",
    description: "Drag the top card away and it slips to the back of the pile.",
    demo: (
      <StackedCards
        className="w-56"
        cardClassName="h-40 rounded-[20px] bg-bg p-5"
        cards={stackCards.map(([t, d]) => (
          <div key={t} className="flex h-full flex-col justify-between select-none">
            <MeshArt seed={t} style={{ width: 36, height: 36, borderRadius: 12 }} />
            <h3 className="text-xl font-semibold">{t}</h3>
            <p className="text-sm text-mute">{d}</p>
          </div>
        ))}
      />
    ),
    code: `import { StackedCards } from "@ashutoshswamy/smoui";

<StackedCards
  className="w-56"
  cardClassName="h-40 rounded-2xl bg-neutral-100 p-5"
  cards={[<p>Brief</p>, <p>Block</p>, <p>Move</p>]}
/>`,
    props: [
      { name: "cards", type: "ReactNode[]", description: "Card contents, first is on top." },
      { name: "threshold", type: "number", default: "90", description: "Drag distance in px that sends a card back." },
      { name: "cardClassName", type: "string", description: "Class on each card." },
      { name: "className", type: "string", description: "Class on the stack. Arrow keys also cycle." },
    ],
  },
  {
    slug: "pill-nav",
    category: "Navigation",
    name: "PillNav",
    description: "Pill whose highlight stretches toward the item you pick.",
    demo: <PillNav items={[{ id: "work", label: "Work" }, { id: "notes", label: "Notes" }, { id: "about", label: "About" }]} />,
    code: `import { PillNav } from "@ashutoshswamy/smoui";

<PillNav
  items={[{ id: "work", label: "Work" }, { id: "about", label: "About" }]}
  onChange={(id) => console.log(id)}
/>`,
    props: [
      { name: "items", type: "{ id: string; label: string }[]", description: "Nav entries." },
      { name: "defaultValue", type: "string", description: "Initially active id. Defaults to the first." },
      { name: "onChange", type: "(id: string) => void", description: "Called when the active item changes." },
    ],
  },
  {
    slug: "magnetic-button",
    category: "Buttons",
    name: "MagneticButton",
    description: "Leans toward the cursor, label drifting further, and springs back.",
    demo: (
      <MagneticButton className="rounded-full bg-ink px-6 py-3 font-medium text-bg">Hover me</MagneticButton>
    ),
    code: `import { MagneticButton } from "@ashutoshswamy/smoui";

<MagneticButton className="rounded-full bg-black px-6 py-3 text-white">Hover me</MagneticButton>`,
    props: [
      { name: "children", type: "ReactNode", description: "Button content." },
      { name: "strength", type: "number", default: "0.35", description: "0-1, how far it follows the cursor." },
      { name: "onClick", type: "() => void", description: "Click handler." },
    ],
  },
  {
    slug: "text-reveal",
    category: "Text",
    name: "TextReveal",
    description: "Words rise on a spring and unblur one by one when scrolled into view.",
    demo: <TextReveal className="text-2xl font-medium tracking-tight" text="Calm, crisp and intentional." />,
    code: `import { TextReveal } from "@ashutoshswamy/smoui";

<TextReveal className="text-3xl" text="Calm, crisp and intentional." />`,
    props: [
      { name: "text", type: "string", description: "Text to reveal." },
      { name: "stagger", type: "number", default: "0.045", description: "Seconds between words." },
      { name: "className", type: "string", description: "Class on the <p>." },
    ],
  },
  {
    slug: "counter",
    category: "Text",
    name: "Counter",
    description: "Counts up on an overdamped spring: fast start, soft landing.",
    demo: <Counter to={12480} className="text-5xl font-semibold tracking-tight" />,
    code: `import { Counter } from "@ashutoshswamy/smoui";

<Counter to={12480} className="text-5xl font-semibold" />`,
    props: [
      { name: "to", type: "number", description: "Target value." },
      { name: "duration", type: "number", default: "1.5", description: "Rough seconds to settle." },
      { name: "className", type: "string", description: "Class on the <span>." },
    ],
  },
  {
    slug: "tilt-card",
    category: "Cards",
    name: "TiltCard",
    description: "3D tilt that follows the pointer, with a gloss sliding the other way.",
    demo: (
      <TiltCard className={`${panel} w-60`}>
        <div className="mb-4 h-24"><MeshArt palette={5} style={{ borderRadius: 14 }} /></div>
        Tilts toward your cursor.
      </TiltCard>
    ),
    code: `import { TiltCard } from "@ashutoshswamy/smoui";

<TiltCard className="rounded-2xl bg-neutral-100 p-8">Tilts toward your cursor.</TiltCard>`,
    props: [
      { name: "max", type: "number", default: "10", description: "Max rotation in degrees." },
      { name: "className", type: "string", description: "Class on the card." },
    ],
  },
  {
    slug: "spotlight-card",
    category: "Cards",
    name: "SpotlightCard",
    description: "Soft light that trails the cursor, optionally revealing a dot or grid texture only where it falls. Your layout classes apply straight to the card.",
    demo: (
      <div className="flex flex-wrap items-center justify-center gap-4">
        <SpotlightCard className={`${panel} flex w-64 items-center gap-3`}>
          <Avatar name="Iris Vale" size={44} />
          <span><span className="block font-medium">Iris Vale</span><span className="block text-sm text-mute">A soft light follows you.</span></span>
        </SpotlightCard>
        <SpotlightCard pattern="dots" size={200} className={`${panel} flex w-64 items-center gap-3`}>
          <MeshArt palette={5} seed="grain" style={{ width: 44, height: 44, borderRadius: 14, flexShrink: 0 }} />
          <span><span className="block font-medium">Hidden grain</span><span className="block text-sm text-mute">Dots appear under the light.</span></span>
        </SpotlightCard>
      </div>
    ),
    code: `import { SpotlightCard } from "@ashutoshswamy/smoui";

<SpotlightCard className="flex items-center gap-3 rounded-2xl bg-neutral-100 p-6">
  <Avatar /> <span>A soft light follows you.</span>
</SpotlightCard>

// texture that only exists under the light
<SpotlightCard pattern="dots" className="rounded-2xl bg-neutral-100 p-8">...</SpotlightCard>`,
    props: [
      { name: "size", type: "number", default: "240", description: "Spotlight radius in px." },
      { name: "color", type: "string", default: "currentColor at 14%", description: "Any CSS color." },
      { name: "pattern", type: '"none" | "dots" | "grid"', default: '"none"', description: "A texture revealed only where the light falls." },
    ],
  },
  {
    slug: "marquee",
    category: "Effects",
    name: "Marquee",
    description: "Seamless loop whose speed is a spring: hover brakes it, leaving releases it.",
    demo: (
      <Marquee duration={14} className="w-full">
        {["Brief", "Block", "Move", "Polish", "Ship", "Repeat"].map((l) => (
          <span key={l} className="flex items-center gap-2 rounded-full bg-bg py-1.5 pl-1.5 pr-4 text-sm">
            <Avatar name={l} size={26} />
            {l}
          </span>
        ))}
      </Marquee>
    ),
    code: `import { Marquee } from "@ashutoshswamy/smoui";

<Marquee duration={14}>
  <span>Brief</span>
  <span>Block</span>
  <span>Move</span>
</Marquee>`,
    props: [
      { name: "children", type: "ReactNode", description: "Items to loop. Must be wider than the container." },
      { name: "duration", type: "number", default: "20", description: "Seconds per loop." },
      { name: "reverse", type: "boolean", default: "false", description: "Scroll right." },
      { name: "slowOnHover", type: "boolean", default: "true", description: "Brake to a crawl under the pointer." },
    ],
  },

  {
    slug: "hold-button",
    category: "Buttons",
    name: "HoldButton",
    description: "Press and hold to confirm. Release early and the fill drains back.",
    demo: <HoldButton className="rounded-full bg-ink px-6 py-3 font-medium text-bg" doneLabel="Published">Hold to publish</HoldButton>,
    code: `import { HoldButton } from "@ashutoshswamy/smoui";

<HoldButton onComplete={() => publish()} doneLabel="Published" className="rounded-full bg-black px-6 py-3 text-white">
  Hold to publish
</HoldButton>`,
    props: [
      { name: "children", type: "ReactNode", description: "Idle label." },
      { name: "doneLabel", type: "ReactNode", default: '"Done"', description: "Label after completing." },
      { name: "holdMs", type: "number", default: "900", description: "Milliseconds to hold." },
      { name: "onComplete", type: "() => void", description: "Called when the hold finishes." },
    ],
  },
  {
    slug: "copy-button",
    category: "Buttons",
    name: "CopyButton",
    description: "Copies text, then swaps its label for a drawn checkmark.",
    demo: <SmoCopyButton text="npm i @ashutoshswamy/smoui" className="rounded-full bg-bg px-5 py-2.5 text-sm font-medium" />,
    code: `import { CopyButton } from "@ashutoshswamy/smoui";

<CopyButton text="npm i @ashutoshswamy/smoui" className="rounded-full bg-neutral-100 px-5 py-2.5" />`,
    props: [
      { name: "text", type: "string", description: "Text written to the clipboard." },
      { name: "label", type: "string", default: '"Copy"', description: "Idle label." },
      { name: "copiedLabel", type: "string", default: '"Copied"', description: "Label after copying." },
    ],
  },
  {
    slug: "toggle",
    category: "Inputs",
    name: "Toggle",
    description: "Spring switch. The knob stretches while pressed.",
    demo: <Toggle label="Notifications" defaultChecked />,
    code: `import { Toggle } from "@ashutoshswamy/smoui";

<Toggle label="Notifications" defaultChecked onChange={(on) => console.log(on)} />`,
    props: [
      { name: "label", type: "string", description: "Accessible name." },
      { name: "checked", type: "boolean", description: "Controlled value." },
      { name: "defaultChecked", type: "boolean", default: "false", description: "Initial value when uncontrolled." },
      { name: "onChange", type: "(checked: boolean) => void", description: "Called on toggle." },
    ],
  },
  {
    slug: "otp-input",
    category: "Inputs",
    name: "OtpInput",
    description: "One-time code field on a single real input, so SMS autofill, paste and the mobile keyboard just work. A highlight glides between cells, characters pop in, and an error shakes the row.",
    demo: <OtpDemo />,
    code: `import { OtpInput } from "@ashutoshswamy/smoui";

<OtpInput
  length={6}
  groupSize={3}
  onComplete={(code) => verify(code)}
  error={wrong ? "That code is not right." : false}
/>`,
    props: [
      { name: "length", type: "number", default: "6", description: "Number of cells." },
      { name: "value / defaultValue", type: "string", description: "Controlled or starting code." },
      { name: "onChange", type: "(value: string) => void", description: "Fires on every change with the code so far." },
      { name: "onComplete", type: "(code: string) => void", description: "Fires once every cell is filled." },
      { name: "type", type: "\"numeric\" | \"alphanumeric\"", default: "\"numeric\"", description: "Digits only, or letters and digits (uppercased)." },
      { name: "mask", type: "boolean", default: "false", description: "Show dots instead of characters." },
      { name: "groupSize", type: "number", description: "Dash after every n cells, e.g. 3 for 123-456." },
      { name: "error", type: "boolean | string", description: "Red cells and a shake. A string is also shown below as the reason." },
      { name: "disabled / autoFocus / name / label", type: "boolean / boolean / string / string", description: "Usual input behaviour. name lets a plain form post the code." },
      { name: "cellClassName", type: "string", description: "Class on each cell." },
    ],
  },
  {
    slug: "star-rating",
    category: "Inputs",
    name: "StarRating",
    description: "Hover previews, click sets. Stars pop in a wave.",
    demo: <StarRating defaultValue={3} />,
    code: `import { StarRating } from "@ashutoshswamy/smoui";

<StarRating defaultValue={3} onChange={(n) => save(n)} />`,
    props: [
      { name: "count", type: "number", default: "5", description: "Number of stars." },
      { name: "defaultValue", type: "number", default: "0", description: "Initial rating." },
      { name: "size", type: "number", default: "28", description: "Star size in px." },
      { name: "onChange", type: "(value: number) => void", description: "Called when a rating is picked." },
    ],
  },
  {
    slug: "number-stepper",
    category: "Inputs",
    name: "NumberStepper",
    description: "Digits roll up or down depending on direction.",
    demo: <NumberStepper defaultValue={2} max={9} className="text-3xl font-semibold" />,
    code: `import { NumberStepper } from "@ashutoshswamy/smoui";

<NumberStepper defaultValue={2} max={9} className="text-3xl" />`,
    props: [
      { name: "defaultValue", type: "number", default: "1", description: "Initial value." },
      { name: "min", type: "number", default: "0", description: "Lower bound." },
      { name: "max", type: "number", default: "99", description: "Upper bound." },
      { name: "onChange", type: "(value: number) => void", description: "Called on change." },
    ],
  },
  {
    slug: "spring-menu",
    category: "Navigation",
    name: "SpringMenu",
    description: "A menu that unrolls from its trigger on a spring. Items cascade in, one highlight stretches between them, and icons, shortcuts, groups and a red danger item are built in. Arrows, Home, End and typing a letter all move through it.",
    demo: (
      <div className="h-80">
        <SpringMenu
          trigger="Options"
          triggerClassName="rounded-full bg-bg px-5 py-2.5 text-sm font-medium"
          items={[
            { label: "Rename", icon: <PencilIcon width={18} height={18} />, hint: "R" },
            { label: "Duplicate", icon: <DocumentTextIcon width={18} height={18} />, hint: "D" },
            { label: "Share", icon: <PaperAirplaneIcon width={18} height={18} />, hint: "S" },
            { label: "Archive", icon: <FolderIcon width={18} height={18} />, disabled: true },
            { label: "Delete", icon: <BoltIcon width={18} height={18} />, danger: true, separatorBefore: true },
          ]}
        />
      </div>
    ),
    code: `import { SpringMenu } from "@ashutoshswamy/smoui";

<SpringMenu
  trigger="Options"
  items={[
    { label: "Rename", hint: "R", onSelect: rename },
    { label: "Delete", danger: true, separatorBefore: true, onSelect: remove },
  ]}
/>`,
    props: [
      { name: "trigger", type: "ReactNode", description: "Trigger button content." },
      { name: "items", type: "{ label; icon?; hint?; danger?; disabled?; separatorBefore?; onSelect? }[]", description: "Menu entries. `danger` turns one red, `separatorBefore` starts a new group, `hint` is a quiet shortcut." },
      { name: "align", type: '"start" | "end"', default: '"start"', description: "Which edge of the trigger the menu lines up with." },
      { name: "triggerClassName", type: "string", description: "Class on the trigger." },
      { name: "menuClassName", type: "string", description: "Class on the menu surface." },
    ],
  },
  {
    slug: "expand-card",
    category: "Cards",
    name: "ExpandCard",
    description: "Card that grows in place to reveal more. Siblings reflow smoothly.",
    demo: (
      <ExpandCard title="Release notes" summary="v0.2.0" className="w-72 rounded-[20px] bg-bg p-5">
        <div className="space-y-3"><AvatarGroup size={28} people={[{ name: "Iris Vale" }, { name: "Teo Marsh" }, { name: "Noor Haddad" }, { name: "Cal Rivers" }, { name: "Ada Quill" }]} max={3} /><p className="text-sm text-mute">Twelve new components, reduced-motion support throughout, and a rebuilt docs site.</p></div>
      </ExpandCard>
    ),
    code: `import { ExpandCard } from "@ashutoshswamy/smoui";

<ExpandCard title="Release notes" summary="v0.2.0" className="w-72 rounded-2xl bg-neutral-100 p-5">
  <p>Twelve new components.</p>
</ExpandCard>`,
    props: [
      { name: "title", type: "ReactNode", description: "Always-visible heading." },
      { name: "summary", type: "ReactNode", description: "Secondary line under the title." },
      { name: "children", type: "ReactNode", description: "Content revealed when open." },
      { name: "defaultOpen", type: "boolean", default: "false", description: "Start expanded." },
    ],
  },
  {
    slug: "word-roll",
    category: "Text",
    name: "WordRoll",
    description: "Words roll through a line, each sliding in as the last slides out.",
    demo: (
      <p className="text-3xl font-semibold tracking-tight">
        Built for <WordRoll words={["designers", "tinkerers", "shipping", "details"]} className="text-accent" />
      </p>
    ),
    code: `import { WordRoll } from "@ashutoshswamy/smoui";

<p className="text-3xl">
  Built for <WordRoll words={["designers", "tinkerers", "details"]} />
</p>`,
    props: [
      { name: "words", type: "string[]", description: "Words to cycle." },
      { name: "interval", type: "number", default: "2.2", description: "Seconds per word." },
    ],
  },
  {
    slug: "streaming-text",
    category: "AI",
    name: "StreamingText",
    description: "Types out like a streamed reply, with a blinking caret.",
    demo: <div className="flex max-w-xs items-start gap-3"><Avatar name="Assistant" size={32} /><StreamingText className="block text-sm leading-relaxed" text="Reduced motion is respected by default, so every component here degrades to a calm static state." /></div>,
    code: `import { StreamingText } from "@ashutoshswamy/smoui";

<StreamingText text="Reduced motion is respected by default." speed={45} />`,
    props: [
      { name: "text", type: "string", description: "Full text to stream." },
      { name: "speed", type: "number", default: "45", description: "Characters per second." },
      { name: "replayKey", type: "string | number", description: "Change to replay the stream." },
    ],
  },
  {
    slug: "morph-tooltip",
    category: "Navigation",
    name: "MorphTooltip",
    description: "One tooltip for the whole toolbar. It stretches to the next tool and resizes to its label.",
    demo: (
      <div className="pt-12">
        <MorphTooltip
          items={[
            { label: "Move", shortcut: "V", icon: <CursorArrowRaysIcon {...iw} /> },
            { label: "Frame", shortcut: "F", icon: <RectangleGroupIcon {...iw} /> },
            { label: "Pen", shortcut: "P", icon: <PencilIcon {...iw} /> },
            { label: "Text", shortcut: "T", icon: <H1Icon {...iw} /> },
            { label: "Comment", shortcut: "C", icon: <ChatBubbleOvalLeftIcon {...iw} /> },
          ]}
        />
      </div>
    ),
    code: `import { MorphTooltip } from "@ashutoshswamy/smoui";

<MorphTooltip
  items={[
    { label: "Move", shortcut: "V", icon: <CursorArrowRaysIcon width={22} height={22} /> },
    { label: "Pen", shortcut: "P", icon: <PencilIcon width={22} height={22} /> },
  ]}
/>`,
    props: [
      { name: "items", type: "{ label: string; icon: ReactNode; shortcut?: string; onClick?: () => void }[]", description: "Tools. Label and shortcut feed the tooltip and the accessible name." },
      { name: "className", type: "string", description: "Class on the wrapper." },
    ],
  },
  {
    slug: "morph-select",
    category: "Inputs",
    name: "MorphSelect",
    description: "Menu springs out of the trigger. One highlight stretches between options.",
    demo: (
      <div className="h-64">
        <MorphSelect
          label="Easing"
          options={[
            { value: "spring", label: "Spring" },
            { value: "inertia", label: "Inertia" },
            { value: "tween", label: "Tween" },
            { value: "keyframes", label: "Keyframes" },
          ]}
        />
      </div>
    ),
    code: `import { MorphSelect } from "@ashutoshswamy/smoui";

<MorphSelect
  label="Easing"
  options={[{ value: "spring", label: "Spring" }, { value: "tween", label: "Tween" }]}
  onChange={(v) => console.log(v)}
/>`,
    props: [
      { name: "options", type: "{ value: string; label: string }[]", description: "Choices." },
      { name: "value / defaultValue", type: "string", description: "Controlled or initial value." },
      { name: "onChange", type: "(value: string) => void", description: "Called on pick." },
      { name: "label", type: "string", description: "Accessible name. Arrow keys, Enter and Escape work." },
    ],
  },
  {
    slug: "jelly-slider",
    category: "Inputs",
    name: "JellySlider",
    description: "Thumb trails the pointer, squashes with speed, stretches like rubber past the ends and lifts a leaning value bubble.",
    demo: <div className="w-72"><JellySlider label="Volume" defaultValue={62} /></div>,
    code: `import { JellySlider } from "@ashutoshswamy/smoui";

<JellySlider label="Volume" defaultValue={62} onChange={(n) => setVolume(n)} />`,
    props: [
      { name: "value / defaultValue", type: "number", default: "40", description: "Controlled or initial value." },
      { name: "min / max / step", type: "number", default: "0 / 100 / 1", description: "Range." },
      { name: "onChange", type: "(value: number) => void", description: "Called as the value changes." },
      { name: "label", type: "string", description: "Accessible name. Arrow keys, Home and End work." },
    ],
  },
  {
    slug: "pricing-table",
    category: "Pricing",
    name: "PricingTable",
    description: "Plans with a monthly/yearly switch. Prices roll to their new value; one highlight stretches between plans.",
    demo: (
      <PricingTable
        featured={1}
        plans={[
          { name: "Starter", description: "For trying things out", monthly: 0, features: ["1 project", "Community support"], cta: "Start free" },
          { name: "Pro", description: "For solo makers", monthly: 19, yearly: 15, features: ["Unlimited projects", "Priority support", "Custom domains"], cta: "Go Pro" },
          { name: "Team", description: "For small studios", monthly: 49, yearly: 39, features: ["Everything in Pro", "Shared workspace", "Roles"], cta: "Start a team" },
        ]}
      />
    ),
    code: `import { PricingTable } from "@ashutoshswamy/smoui";

<PricingTable
  featured={1}
  plans={[
    { name: "Starter", monthly: 0, features: ["1 project"] },
    { name: "Pro", monthly: 19, yearly: 15, features: ["Unlimited projects"], onSelect: checkout },
  ]}
/>`,
    props: [
      { name: "plans", type: "{ name: string; description?: string; monthly: number; yearly?: number; features: string[]; cta?: string; onSelect?: () => void }[]", description: "Plans. `yearly` is the per-month price when billed yearly." },
      { name: "featured", type: "number", default: "0", description: "Index of the plan that holds the highlight until you hover another." },
      { name: "currency", type: "string", default: '"$"', description: "Symbol before the price." },
    ],
  },
  {
    slug: "floating-input",
    category: "Inputs",
    name: "FloatingInput",
    description: "Label floats up on a spring. Errors blur in and the field shakes.",
    demo: <FloatingInput label="Email" type="email" hint="We never share it." />,
    code: `import { FloatingInput } from "@ashutoshswamy/smoui";

<FloatingInput label="Email" type="email" name="email" error="Enter a valid email" />`,
    props: [
      { name: "label", type: "string", description: "Floating label, a real <label> bound to the input." },
      { name: "error", type: "string", description: "Error text below the field. Shakes the field when it appears." },
      { name: "hint", type: "string", description: "Helper text below the field." },
      { name: "trailing", type: "ReactNode", description: "Content at the right edge, inside the field." },
      { name: "...input props", type: "InputHTMLAttributes", description: "name, value, onChange, ref and the rest pass through." },
    ],
  },
  {
    slug: "password-input",
    category: "Inputs",
    name: "PasswordInput",
    description: "An eye that opens and shuts, one strength rail that fills and changes colour, a hint naming the next thing to fix, and a Caps Lock warning.",
    demo: <PasswordInput />,
    code: `import { PasswordInput } from "@ashutoshswamy/smoui";

<PasswordInput name="password" showStrength />`,
    props: [
      { name: "showStrength", type: "boolean", default: "true", description: "Show the strength rail and the next-step hint." },
      { name: "label", type: "string", default: '"Password"', description: "Floating label." },
      { name: "...FloatingInput props", type: "FloatingInputProps", description: "error, hint, name, value, onChange, ref." },
    ],
  },
  {
    slug: "search-input",
    category: "Inputs",
    name: "SearchInput",
    description: "A round button that grows into a field on a spring.",
    demo: <SearchInput placeholder="Search components" />,
    code: `import { SearchInput } from "@ashutoshswamy/smoui";

<SearchInput placeholder="Search" onChange={(q) => setQuery(q)} />`,
    props: [
      { name: "placeholder", type: "string", default: '"Search"', description: "Field placeholder." },
      { name: "width", type: "number | string", default: "280", description: "Open width: px, or any CSS length such as \"100%\"." },
      { name: "defaultOpen", type: "boolean", default: "false", description: "Start expanded." },
      { name: "collapsible", type: "boolean", default: "true", description: "Set false for an always-open field, like a header search." },
      { name: "shortcut", type: "string", description: "A key hint shown while the field is empty, e.g. \"/\". Hidden on touch screens." },
      { name: "ref", type: "{ focus(): void }", description: "Opens the field if folded and focuses it." },
      { name: "onChange / onSubmit", type: "(value: string) => void", description: "Escape or an empty blur folds it back." },
    ],
  },
  {
    slug: "tag-input",
    category: "Inputs",
    name: "TagInput",
    description: "Enter or comma adds a tag. Tags pop in and out and the rest reflow.",
    demo: <TagInput label="Skills" defaultValue={["Motion", "React"]} placeholder="Add a skill" />,
    code: `import { TagInput } from "@ashutoshswamy/smoui";

<TagInput label="Skills" defaultValue={["Motion"]} onChange={(tags) => save(tags)} />`,
    props: [
      { name: "label", type: "string", description: "Accessible name." },
      { name: "value / defaultValue", type: "string[]", description: "Controlled or initial tags." },
      { name: "onChange", type: "(tags: string[]) => void", description: "Called on add or remove. Backspace removes the last." },
      { name: "placeholder", type: "string", default: '"Add a tag"', description: "Shown while empty." },
    ],
  },
  {
    slug: "file-drop",
    category: "Inputs",
    name: "FileDrop",
    description: "Wakes as a file nears, swallows it, shows the upload on a ring and floods green.",
    demo: <FileDrop />,
    code: `import { FileDrop } from "@ashutoshswamy/smoui";

<FileDrop
  accept="image/*,.pdf"
  maxSize={20e6}
  onFile={async (file, onProgress) => {
    await upload(file, onProgress); // fraction 0 to 1
  }}
/>`,
    props: [
      { name: "onFile", type: "(file: File, onProgress: (f: number) => void) => Promise<void> | void", description: "Receives the file. Return a promise to drive the ring; without onFile progress is simulated and nothing is sent." },
      { name: "accept", type: "string", description: "Allowed types, like the input accept attribute." },
      { name: "maxSize", type: "number", description: "Largest file in bytes." },
      { name: "hint", type: "string", default: '"Drop a file here or click to browse"', description: "Idle helper line." },
    ],
  },
  {
    slug: "profile-card",
    category: "Cards",
    name: "ProfileCard",
    description: "Grainy mesh banner that drifts with the pointer, rolling stats and a Follow button that morphs. Following is optimistic: it updates at once and rolls back if your request fails.",
    demo: (
      <ProfileCard
        name="Mara Okonkwo"
        role="Product designer"
        bio="Designing calm tools for busy teams."
        stats={[{ label: "Followers", value: 2480 }, { label: "Following", value: 312 }, { label: "Shots", value: 87 }]}
      />
    ),
    code: `import { ProfileCard } from "@ashutoshswamy/smoui";

<ProfileCard
  name="Mara Okonkwo"
  role="Product designer"
  stats={[{ label: "Followers", value: 2480 }, { label: "Shots", value: 87 }]}
  onFollow={(on) => console.log(on)}
/>

// <ProfileCard variant="compact" name="..." role="..." />`,
    props: [
      { name: "name / role / bio", type: "string", description: "Text content." },
      { name: "avatar", type: "string", description: "Photo URL. Without one, a mesh avatar is generated from the name." },
      { name: "palette", type: "number", description: "0-7, picks the mesh colors. Defaults to a hash of the name." },
      { name: "stats", type: "{ label: string; value: number }[]", description: "Counted stats. A stat labelled Followers ticks up when you follow." },
      { name: "variant", type: '"banner" | "compact"', default: '"banner"', description: "Compact is a single row." },
      { name: "banner", type: "string", description: "Banner image URL. Without one, the grainy mesh is used." },
      { name: "following / defaultFollowing", type: "boolean", description: "Controlled or initial follow state." },
      { name: "onFollow", type: "(on: boolean) => void | Promise<unknown>", description: "Return a promise to get optimistic updates: the card shows the new state now and rolls back if it rejects." },
    ],
  },
  {
    slug: "testimonial",
    category: "Cards",
    name: "Testimonial",
    description: "A customer's words, set large. They arrive a word at a time on scroll, and an optional highlight is swept across the phrase that matters. Replace the sample with a real quote.",
    demo: <Testimonial quote="Replace this sample with a real customer quote that says what changed for them." highlight="what changed for them" author="Customer name" role="Example attribution" />,
    code: `import { Testimonial } from "@ashutoshswamy/smoui";

<Testimonial quote="Your real customer quote" author="Customer name" role="Title, Company" />`,
    props: [
      { name: "highlight", type: 'string', description: "A phrase from the quote to sweep a highlighter across." },
      { name: "rating", type: 'number', description: "Adds a star row." },
      { name: "quote", type: "string", description: "Quoted words." },
      { name: "author", type: "string", description: "Person attributed to the quote." },
      { name: "role / avatar", type: "string", description: "Optional attribution and photo URL." },
    ],
  },
  {
    slug: "review",
    category: "Cards",
    name: "Review",
    description: "A review you can read quickly. Long ones fold to three lines and unfold in place; Helpful counts up as you press it.",
    demo: <Review author="Sample reviewer" rating={4.5} title="Example review" verified helpful={12} date="Sample date" body="Replace this sample with a real product review. Long reviews fold to three lines and unfold in place, so a page of them stays easy to scan. This one is long enough to show it." />,
    code: `import { Review } from "@ashutoshswamy/smoui";

<Review author="Reviewer name" rating={4.5} title="Review title" body="Review text" />`,
    props: [
      { name: "verified", type: 'boolean', description: "Marks a confirmed purchase." },
      { name: "helpful / onHelpful", type: 'number / (on) => void', description: "Adds a Helpful button that counts up." },
      { name: "author / body", type: "string", description: "Reviewer and review text." },
      { name: "rating", type: "number", description: "Score from zero to five, including halves." },
      { name: "title / date / avatar", type: "string", description: "Optional headline, date label, and photo URL." },
    ],
  },
  {
    slug: "rating-summary",
    category: "Data",
    name: "RatingSummary",
    description: "The average, the spread, and a way into the reviews. The score counts up, bars fill row by row, and rows can filter to a star level.",
    demo: <RatingSummary ratings={[5, 5, 4, 5, 3, 4, 5, 4]} />,
    code: `import { RatingSummary } from "@ashutoshswamy/smoui";

<RatingSummary ratings={reviews.map(review => review.rating)} />`,
    props: [{ name: "ratings", type: "number[]", description: "Individual scores from one to five." }],
  },
  {
    slug: "product-card",
    category: "Cards",
    name: "ProductCard",
    description: "A product with a gallery worth using: the picture follows your pointer and zooms, slides the way you move through the set, and the add button confirms when the add has happened.",
    demo: <ProductCardDemo images={sampleProductImages} />,
    code: `import { ProductCard } from "@ashutoshswamy/smoui";

<ProductCard name="Notebook" price="$24" images={[{ src: "/front.jpg", alt: "Notebook front" }, { src: "/back.jpg", alt: "Notebook back" }]} onAction={() => addToCart()} />`,
    props: [
      { name: "badge / compareAt", type: 'string', description: "A tag over the picture and a struck-through earlier price." },
      { name: "rating / reviews", type: 'number', description: "A star row under the name." },
      { name: "onWishlist", type: '(on: boolean) => void', description: "Adds a heart button." },
      { name: "onAction", type: '() => void | Promise', description: "A promise shows a busy state, then confirms." },
      { name: "onFilter", type: '(stars: number | null) => void', description: "Makes each row a button that filters to that level." },
      { name: "name / price", type: "string", description: "Product title and formatted price." },
      { name: "images", type: "{ src: string; alt: string }[]", description: "Gallery images with descriptive alt text." },
      { name: "description", type: "string", description: "Optional supporting detail." },
      { name: "onAction / actionLabel", type: "() => void / string", description: "Optional action button and its label." },
    ],
  },
  {
    slug: "event-ticket",
    category: "Cards",
    name: "EventTicket",
    description: "An admission pass that looks like one: real notches cut at the tear-off, a dotted perforation and a barcode drawn from the code.",
    demo: <EventTicket event="Sample event" date="Friday, 7:00 PM" venue="Example venue" admission="Demo ticket" seat="A12" gate="Gate 3" code="SM-2041-7731" />,
    code: `import { EventTicket } from "@ashutoshswamy/smoui";

<EventTicket event="Event name" date="Friday · 7:00 PM" venue="Venue name" seat="A12" code="YOUR-CODE" />`,
    props: [
      { name: "gate", type: 'string', description: "Shown on the stub." },
      { name: "code", type: 'string', description: "Printed under the barcode, which is drawn from it." },
      { name: "event / date / venue", type: "string", description: "Event details." },
      { name: "admission / seat / code", type: "string", description: "Optional ticket details." },
    ],
  },
  {
    slug: "comment-thread",
    category: "Cards",
    name: "CommentThread",
    description: "A conversation that reads as one. Replies hang off a thin rail and fold away, likes count as they change, and the reply box opens in place and grows as you type.",
    demo: <CommentThreadDemo />,
    code: `import { CommentThread } from "@ashutoshswamy/smoui";

<CommentThread comments={comments} onReply={(parentId, body) => saveReply(parentId, body)} />`,
    props: [
      { name: "onLike", type: '(id, on) => void', description: "Adds a like button with a rolling count on each comment." },
      { name: "comments[].likes", type: 'number', description: "Starting like count." },
      { name: "comments", type: "CommentItem[]", description: "Comments with optional nested replies." },
      { name: "onReply", type: "(parentId: string, body: string) => void", description: "Enables the reply composer; update comments in the parent." },
    ],
  },
  {
    slug: "stat-card",
    category: "Cards",
    name: "StatCard",
    description: "Metric tile. New values count into place and briefly flash; pass live values from your data source.",
    demo: (
      <div className="grid gap-3 sm:grid-cols-2">
        <LiveStatCardDemo />
        <StatCard label="Sample trend" value={24} delta={12.4} data={[12, 18, 15, 22, 20, 28, 34]} />
      </div>
    ),
    code: `import { useEffect, useState } from "react";
import { StatCard } from "@ashutoshswamy/smoui";

function LiveStat() {
  const [value, setValue] = useState(24);
  useEffect(() => {
    const timer = setInterval(() => setValue(n => n + 1), 2500);
    return () => clearInterval(timer);
  }, []);
  return <StatCard label="Demo counter" value={value} />;
}`,
    props: [
      { name: "label", type: "string", description: "Metric name." },
      { name: "value", type: "number", description: "Counts and flashes whenever the value changes." },
      { name: "prefix / suffix / decimals", type: "string / string / number", description: "Number formatting." },
      { name: "delta", type: "number", description: "Percent change. Sign sets arrow and color." },
      { name: "data", type: "number[]", description: "Trend line points." },
    ],
  },
  {
    slug: "sparkline",
    category: "Charts",
    name: "Sparkline",
    description: "Tiny trend line that draws itself and ends in a dot.",
    demo: <Sparkline data={[8, 12, 9, 16, 14, 22, 19, 28]} width={200} height={56} />,
    code: `import { Sparkline } from "@ashutoshswamy/smoui";

<Sparkline data={[8, 12, 9, 16, 14, 22, 19, 28]} width={200} height={56} />`,
    props: [
      { name: "data", type: "number[]", description: "Points." },
      { name: "width / height", type: "number", default: "120 / 36", description: "Size in px." },
      { name: "label", type: "string", default: '"Trend"', description: "Accessible description." },
    ],
  },
  {
    slug: "area-chart",
    category: "Charts",
    name: "AreaChart",
    description: "Draws itself in. A guide, dot and tooltip follow the pointer on springs.",
    demo: <div className="w-full max-w-md"><AreaChart data={monthly} prefix="$" label="Monthly revenue" /></div>,
    code: `import { AreaChart } from "@ashutoshswamy/smoui";

<AreaChart
  data={[{ label: "Jan", value: 1240 }, { label: "Feb", value: 1810 }]}
  prefix="$"
/>`,
    props: [
      { name: "data", type: "{ label: string; value: number }[]", description: "Points. Needs at least 2." },
      { name: "height", type: "number", default: "200", description: "Plot height in px. Width fills the parent." },
      { name: "prefix / suffix", type: "string", description: "Wrap the value, e.g. prefix=\"$\". Or pass `format` as a function." },
      { name: "label", type: "string", description: "Accessible description. Arrow keys move the tooltip." },
    ],
  },
  {
    slug: "bar-chart",
    category: "Charts",
    name: "BarChart",
    description: "Bars grow in a wave. The pointed bar lights up and its value pops above it.",
    demo: <div className="w-full max-w-md"><BarChart data={monthly} prefix="$" label="Monthly revenue" /></div>,
    code: `import { BarChart } from "@ashutoshswamy/smoui";

<BarChart data={[{ label: "Jan", value: 1240 }, { label: "Feb", value: 1810 }]} />`,
    props: [
      { name: "data", type: "{ label: string; value: number }[]", description: "Bars." },
      { name: "height", type: "number", default: "180", description: "Bar area height in px." },
      { name: "highlight", type: "number", description: "Bar that holds the highlight. Defaults to the tallest." },
      { name: "prefix / suffix", type: "string", description: "Wrap the value. Or pass `format` as a function." },
    ],
  },
  {
    slug: "donut-chart",
    category: "Charts",
    name: "DonutChart",
    description: "Ring sweeps in segment by segment. Hover swells a segment and swaps the center.",
    demo: <DonutChart data={[{ label: "Direct", value: 4200 }, { label: "Search", value: 3100 }, { label: "Social", value: 1800 }, { label: "Email", value: 900 }]} totalLabel="Visits" />,
    code: `import { DonutChart } from "@ashutoshswamy/smoui";

<DonutChart data={[{ label: "Direct", value: 4200 }, { label: "Search", value: 3100 }]} totalLabel="Visits" />`,
    props: [
      { name: "data", type: "{ label: string; value: number }[]", description: "Segments. Colors are tones of the accent." },
      { name: "size / thickness", type: "number", default: "168 / 18", description: "Ring size and stroke in px." },
      { name: "totalLabel", type: "string", default: '"Total"', description: "Caption under the total." },
      { name: "prefix / suffix", type: "string", description: "Wrap the value. Or pass `format` as a function." },
    ],
  },
  {
    slug: "copy-command",
    category: "Buttons",
    name: "CopyCommand",
    description: "A command line with a Copy button. The icon turns to a check, the word rolls to Copied and the button grows to fit.",
    demo: <CopyCommand command="npm i @ashutoshswamy/smoui" />,
    code: `import { CopyCommand } from "@ashutoshswamy/smoui";

<CopyCommand command="npm i @ashutoshswamy/smoui" />`,
    props: [
      { name: "command", type: "string", description: "Text shown and copied." },
      { name: "prompt", type: "string", default: '"$"', description: "Dimmed prefix. Not copied." },
      { name: "onCopy", type: "() => void", description: "Called after copying." },
    ],
  },
  {
    slug: "like-button",
    category: "Buttons",
    name: "LikeButton",
    description: "Heart squashes and bounces, fills, and throws out a ring of dots. The count rolls by one.",
    demo: <LikeButton count={1284} />,
    code: `import { LikeButton } from "@ashutoshswamy/smoui";

<LikeButton count={1284} onChange={(liked) => save(liked)} />`,
    props: [
      { name: "count", type: "number", description: "Count without your like. Shown +1 while liked." },
      { name: "defaultLiked", type: "boolean", default: "false", description: "Start liked." },
      { name: "onChange", type: "(liked: boolean) => void", description: "Called on toggle." },
    ],
  },
  {
    slug: "morph-island",
    category: "Effects",
    name: "MorphIsland",
    description: "A pill that morphs between states: width lands first, height a beat later, content swaps with a blur.",
    demo: (
      <MorphIsland
        states={[
          { id: "idle", width: 150, height: 40, children: <span className="px-4 text-sm font-medium">Now playing</span> },
          { id: "track", width: 300, height: 84, children: (
            <span className="flex w-full items-center gap-3 px-4">
              <MeshArt palette={3} style={{ width: 48, height: 48, borderRadius: 16, flexShrink: 0 }} />
              <span><span className="block text-sm font-semibold">Slow Light</span><span className="block text-xs opacity-60">Marlowe Hart</span></span>
            </span>
          ) },
          { id: "timer", width: 120, height: 40, children: <span className="px-4 text-sm font-semibold tabular-nums">02:14</span> },
        ]}
      />
    ),
    code: `import { MorphIsland } from "@ashutoshswamy/smoui";

<MorphIsland
  states={[
    { id: "idle", width: 150, height: 40, children: <span>Now playing</span> },
    { id: "track", width: 300, height: 84, children: <Track /> },
  ]}
/>`,
    props: [
      { name: "states", type: "{ id: string; width: number; height: number; children: ReactNode }[]", description: "Each state's size and content." },
      { name: "value", type: "string", description: "Controlled active id." },
      { name: "interval", type: "number", default: "2.8", description: "Seconds between automatic steps. 0 turns autoplay off. Clicking stops it and steps." },
      { name: "onChange", type: "(id: string) => void", description: "Called when a click steps to a new state." },
    ],
  },
  {
    slug: "goo-menu",
    category: "Navigation",
    name: "GooMenu",
    description: "A plus that throws its items out as liquid bubbles and fuses them back on close.",
    demo: (
      <div className="pt-28">
        <GooMenu
          items={[
            { label: "Camera", icon: <CameraIcon width={22} height={22} /> },
            { label: "Photo", icon: <PhotoIcon width={22} height={22} /> },
            { label: "Message", icon: <PaperAirplaneIcon width={22} height={22} /> },
            { label: "Settings", icon: <Cog6ToothIcon width={22} height={22} /> },
          ]}
        />
      </div>
    ),
    code: `import { GooMenu } from "@ashutoshswamy/smoui";

<GooMenu
  items={[
    { label: "Camera", icon: <CameraIcon width={22} height={22} />, onSelect: openCamera },
    { label: "Message", icon: <PaperAirplaneIcon width={22} height={22} /> },
  ]}
/>`,
    props: [
      { name: "items", type: "{ label: string; icon: ReactNode; onSelect?: () => void }[]", description: "Bubbles, laid out on an upward arc." },
      { name: "radius", type: "number", default: "104", description: "Distance from the button in px. Leave this much room above." },
      { name: "goo", type: "number", default: "10", description: "Fusion strength: higher fuses bubbles from further away." },
    ],
  },
  {
    slug: "wheel-picker",
    category: "Inputs",
    name: "WheelPicker",
    description: "Drag or flick and it coasts, then snaps. Rows tilt and fade away from the center.",
    demo: <div className="w-40"><WheelPicker label="Month" defaultIndex={4} items={["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]} /></div>,
    code: `import { WheelPicker } from "@ashutoshswamy/smoui";

<WheelPicker label="Month" items={["January", "February", "March"]} onChange={(i, v) => setMonth(v)} />`,
    props: [
      { name: "items", type: "string[]", description: "Rows." },
      { name: "defaultIndex", type: "number", default: "0", description: "Initial row." },
      { name: "onChange", type: "(index: number, value: string) => void", description: "Called as the selection passes a row." },
      { name: "itemHeight", type: "number", default: "42", description: "Row height in px." },
      { name: "label", type: "string", description: "Accessible name. Arrow keys and the mouse wheel work." },
    ],
  },
  {
    slug: "side-nav",
    category: "Navigation",
    name: "SideNav",
    description: "Vertical nav. A hover pill stretches toward the item you point at; a marker stretches to the selected one.",
    demo: (
      <SideNav
        items={[
          { id: "home", label: "Overview", icon: <Squares2X2Icon width={20} height={20} /> },
          { id: "stats", label: "Analytics", icon: <ChartBarIcon width={20} height={20} /> },
          { id: "likes", label: "Favourites", icon: <HeartIcon width={20} height={20} /> },
          { id: "alerts", label: "Alerts", icon: <BellIcon width={20} height={20} /> },
        ]}
      />
    ),
    code: `import { SideNav } from "@ashutoshswamy/smoui";

<SideNav
  items={[{ id: "home", label: "Overview", icon: <Squares2X2Icon width={20} height={20} /> }, { id: "stats", label: "Analytics" }]}
  onChange={(id) => go(id)}
/>`,
    props: [
      { name: "items", type: "{ id: string; label: string; icon?: ReactNode }[]", description: "Entries." },
      { name: "defaultValue", type: "string", description: "Initially selected id." },
      { name: "onChange", type: "(id: string) => void", description: "Called on select." },
    ],
  },
  {
    slug: "glass-lens",
    category: "Effects",
    name: "GlassLens",
    description: "A magnifier that drifts after the cursor like a drop of water. Press to zoom further.",
    demo: (
      <GlassLens className="w-full max-w-sm rounded-[20px] bg-bg p-6">
        <h3 className="text-xl font-semibold tracking-tight">Small print, made readable</h3>
        <p className="mt-2 text-sm text-mute">Move over the text. The lens follows with a little lag and magnifies what is underneath.</p>
      </GlassLens>
    ),
    code: `import { GlassLens } from "@ashutoshswamy/smoui";

<GlassLens className="rounded-2xl p-6" zoom={1.7}>
  <h3>Small print, made readable</h3>
</GlassLens>`,
    props: [
      { name: "children", type: "ReactNode", description: "Content to magnify." },
      { name: "zoom", type: "number", default: "1.7", description: "Magnification at rest." },
      { name: "zoomPressed", type: "number", default: "2.4", description: "Magnification while pressed." },
      { name: "size", type: "number", default: "150", description: "Lens diameter in px." },
    ],
  },
  {
    slug: "avatar-group",
    category: "Cards",
    name: "AvatarGroup",
    description: "A tucked stack of avatars. Point at one and it lifts, its neighbours part around it and a tooltip names it. The +N chip opens the rest as a list.",
    demo: (
      <div className="grid justify-items-center gap-5">
        <AvatarGroup size={48} max={4} people={[{ name: "Iris Vale", detail: "Design", status: "online" }, { name: "Teo Marsh", detail: "Engineering", status: "busy" }, { name: "Noor Haddad", detail: "Product", status: "away" }, { name: "Cal Rivers", detail: "Support" }, { name: "Ada Quill", detail: "Engineering", status: "online" }, { name: "Jun Park", detail: "Finance" }, { name: "Rae Lindqvist", detail: "Legal" }]} />
        <div className="flex items-center gap-3"><Avatar name="Mara Okonkwo" size={48} /><Avatar name="Leo Brandt" size={48} /><Avatar name="Sade Idowu" size={48} /></div>
      </div>
    ),
    code: `import { Avatar, AvatarGroup, MeshArt } from "@ashutoshswamy/smoui";

<AvatarGroup
  max={4}
  people={[
    { name: "Iris Vale", detail: "Design", status: "online" },
    { name: "Teo Marsh", detail: "Engineering", src: "/teo.jpg" },
  ]}
/>
<Avatar name="Mara Okonkwo" size={48} />
<div className="h-24 w-40"><MeshArt seed="cover" /></div>`,
    props: [
      { name: "AvatarGroup people", type: "{ name; detail?; src?; palette?; status? }[]", description: "Members. Without src, a mesh avatar is generated from the name. detail shows in the tooltip and list; status (online, away, busy) adds a presence dot." },
      { name: "AvatarGroup max", type: "number", default: "4", description: "Shown before the +N chip." },
      { name: "AvatarGroup size / overlap", type: "number", default: "40 / 0.32", description: "Avatar size in px and how far each tucks under the next (0 to 0.6)." },
      { name: "AvatarGroup ringColor", type: "string", description: "Colour of the gap between avatars. Match the surface behind the group." },
      { name: "Avatar name / src / size / palette", type: "string / string / number / number", description: "Single avatar. Palette 0-7." },
      { name: "MeshArt seed / palette", type: "string / number", description: "A block of grainy mesh that fills its box: covers, banners, placeholders." },
    ],
  },
  {
    slug: "slide-to-confirm",
    category: "Buttons",
    name: "SlideToConfirm",
    description: "Drag across to confirm. Ink follows the thumb, floods on release and turns green when the work is done.",
    demo: <SlideToConfirm label="Slide to pay $48.00" confirmingLabel="Paying" doneLabel="Paid" />,
    code: `import { SlideToConfirm } from "@ashutoshswamy/smoui";

<SlideToConfirm
  label="Slide to pay $48.00"
  confirmingLabel="Paying"
  doneLabel="Paid"
  onConfirm={async () => { await pay(); }}
/>`,
    props: [
      { name: "label / confirmingLabel / doneLabel", type: "string", description: "Idle, busy and done text." },
      { name: "onConfirm", type: "() => Promise<unknown> | unknown", description: "The real work. A rejection sends the thumb home." },
      { name: "resetAfter", type: "number | null", default: "2600", description: "Rewind after done, in ms. null stays done." },
      { name: "disabled", type: "boolean", default: "false", description: "Blocks input. Enter or Space also confirms." },
    ],
  },
  {
    slug: "expand-list",
    category: "Cards",
    name: "ExpandList",
    description: "Click a row and it rises and opens into a detail card while the others sink away.",
    demo: (
      <ExpandList
        items={[
          { id: "a", title: "Atlas House", subtitle: "Lisbon, 4 nights", meta: "$820", detail: "A quiet stone house above the old town, with a roof terrace.", chips: ["2 beds", "Terrace"], action: "Book stay" },
          { id: "b", title: "Pine Cabin", subtitle: "Oslo, 3 nights", meta: "$540", detail: "A timber cabin at the edge of the forest, with a lake sauna.", chips: ["1 bed", "Sauna"], action: "Book stay" },
          { id: "c", title: "Salt Loft", subtitle: "Tunis, 5 nights", meta: "$610", detail: "A white loft two streets from the sea, with tall windows.", chips: ["2 beds", "Sea view"], action: "Book stay" },
        ]}
      />
    ),
    code: `import { ExpandList } from "@ashutoshswamy/smoui";

<ExpandList
  items={[
    { id: "a", title: "Atlas House", subtitle: "Lisbon, 4 nights", meta: "$820", detail: "A quiet stone house.", chips: ["2 beds"], action: "Book stay", image: "/atlas.jpg" },
  ]}
/>`,
    props: [
      { name: "items", type: "{ id; title; subtitle?; meta?; detail; chips?; action?; onAction?; image?; palette? }[]", description: "Rows. Without image, a mesh cover is generated from the title." },
    ],
  },
  {
    slug: "swipe-deck",
    category: "Cards",
    name: "SwipeDeck",
    description: "Drag the top card: it tilts, a label fades in, and past the threshold it flies off while the next rises. Undo brings the last card back from the side it left by.",
    demo: (
      <SwipeDeck
        cards={[
          { id: "1", title: "Marlowe Hart", subtitle: "Illustrator, Porto" },
          { id: "2", title: "Dune Studio", subtitle: "Motion design, Berlin" },
          { id: "3", title: "Kira Sato", subtitle: "Type designer, Osaka" },
          { id: "4", title: "North Shore", subtitle: "Photography, Cape Town" },
        ]}
      />
    ),
    code: `import { SwipeDeck } from "@ashutoshswamy/smoui";

<SwipeDeck
  cards={[{ id: "1", title: "Marlowe Hart", subtitle: "Illustrator", image: "/m.jpg" }]}
  onSwipe={(card, dir) => save(card.id, dir)}
/>`,
    props: [
      { name: "cards", type: "{ id; title; subtitle?; image?; palette?; children? }[]", description: "The pile. Without image, a mesh cover is generated." },
      { name: "threshold", type: "number", default: "110", description: "Drag in px that counts as a decision." },
      { name: "onSwipe", type: "(card, direction: 'left' | 'right') => void", description: "Called on each decision. Arrow keys and the buttons decide too." },
      { name: "labels", type: "[string, string]", default: '["Nope", "Like"]', description: "Decision labels." },
      { name: "width", type: "number", default: "260", description: "Card width in px. Height follows at about 1.23x." },
    ],
  },
  {
    slug: "parallax-ticket",
    category: "Cards",
    name: "ParallaxTicket",
    description: "Tilts toward the pointer with layers drifting at different depths. Click to flip to the barcode.",
    demo: <ParallaxTicket title="LIS to OSL" subtitle="Flight 427" palette={1} fields={[{ label: "Gate", value: "B12" }, { label: "Seat", value: "14A" }, { label: "Boards", value: "09:40" }]} />,
    code: `import { ParallaxTicket } from "@ashutoshswamy/smoui";

<ParallaxTicket
  title="LIS to OSL"
  subtitle="Flight 427"
  fields={[{ label: "Gate", value: "B12" }, { label: "Seat", value: "14A" }]}
/>`,
    props: [
      { name: "title / subtitle", type: "string", description: "Front text." },
      { name: "fields", type: "{ label: string; value: string }[]", description: "Small facts along the bottom." },
      { name: "palette", type: "number", description: "0-7, mesh colors. Defaults to a hash of the title." },
      { name: "backText", type: "string", default: '"Scan at the gate"', description: "Caption under the barcode on the back." },
    ],
  },
  {
    slug: "magnetic-tiles",
    category: "Cards",
    name: "MagneticTiles",
    description: "Tiles lean toward the cursor in 3D. Click one and it opens into a card on a shared-layout spring.",
    demo: (
      <MagneticTiles
        tiles={[
          { id: "wallet", label: "Wallet", icon: <WalletIcon width={28} height={28} />, detail: "Cards, balances and recent activity in one place." },
          { id: "tickets", label: "Tickets", icon: <TicketIcon width={28} height={28} />, detail: "Everything you have booked, ready to scan." },
          { id: "places", label: "Places", icon: <MapPinIcon width={28} height={28} />, detail: "Saved spots and the routes between them." },
          { id: "explore", label: "Explore", icon: <MapIcon width={28} height={28} />, detail: "Ideas picked from what you saved." },
          { id: "alerts", label: "Alerts", icon: <BellIcon width={28} height={28} />, detail: "Quiet by default, loud only when it matters." },
          { id: "settings", label: "Settings", icon: <Cog6ToothIcon width={28} height={28} />, detail: "Theme, motion and account." },
        ]}
      />
    ),
    code: `import { MagneticTiles } from "@ashutoshswamy/smoui";

<MagneticTiles
  tiles={[{ id: "wallet", label: "Wallet", icon: <WalletIcon width={28} height={28} />, detail: "Cards and balances." }]}
/>`,
    props: [
      { name: "tiles", type: "{ id: string; label: string; icon: ReactNode; detail?: string }[]", description: "Tiles." },
      { name: "columns", type: "number", default: "3", description: "Grid columns." },
      { name: "pull / tilt", type: "number", default: "12 / 12", description: "Px moved toward the cursor and degrees of tilt." },
      { name: "onOpenChange", type: "(id: string | null) => void", description: "The open tile's id, or null when it closes. The grid behind an open tile is inert and focus returns to the tile on close." },
    ],
  },
  {
    slug: "ring-chart",
    category: "Charts",
    name: "RingChart",
    description: "Concentric progress rings that sweep in with a stagger. Point at one and the center reads its value.",
    demo: <RingChart rings={[{ label: "Move", value: 78 }, { label: "Exercise", value: 52 }, { label: "Stand", value: 91 }]} />,
    code: `import { RingChart } from "@ashutoshswamy/smoui";

<RingChart rings={[{ label: "Move", value: 78 }, { label: "Stand", value: 91, max: 100 }]} />`,
    props: [
      { name: "rings", type: "{ label: string; value: number; max?: number }[]", description: "Outer ring first. max defaults to 100." },
      { name: "size / thickness", type: "number", default: "180 / 14", description: "Px." },
      { name: "center", type: "{ value: string; label: string }", description: "Center text when nothing is hovered. Defaults to the average." },
    ],
  },
  {
    slug: "gauge",
    category: "Charts",
    name: "Gauge",
    description: "Half-circle gauge: the arc fills on a soft spring, a dot rides its end and the number counts with it.",
    demo: <Gauge value={72} label="Health score" suffix="%" />,
    code: `import { Gauge } from "@ashutoshswamy/smoui";

<Gauge value={72} min={0} max={100} label="Health score" suffix="%" />`,
    props: [
      { name: "value / min / max", type: "number", default: "- / 0 / 100", description: "Range and current value." },
      { name: "label / suffix", type: "string", description: "Caption and unit." },
      { name: "size", type: "number", default: "220", description: "Width in px." },
    ],
  },
  {
    slug: "heatmap",
    category: "Charts",
    name: "Heatmap",
    description: "Contribution-style grid. Cells pop in as a diagonal wave; a tooltip follows the pointer on a spring.",
    demo: <Heatmap data={heat} label="Activity" />,
    code: `import { Heatmap } from "@ashutoshswamy/smoui";

<Heatmap data={Array.from({ length: 140 }, (_, i) => (i * 7) % 5)} rows={7} />`,
    props: [
      { name: "data", type: "number[]", description: "Values in column order, rows cells per column." },
      { name: "rows", type: "number", default: "7", description: "Cells per column." },
      { name: "cell / gap", type: "number", default: "14 / 4", description: "Px." },
      { name: "describe", type: "(value: number, index: number) => string", description: "Tooltip text (a function; use it from a client component)." },
    ],
  },
  {
    slug: "line-chart",
    category: "Charts",
    name: "LineChart",
    description: "Multi-series lines that draw in. A guide scrubs across and the legend chips toggle lines on a spring.",
    demo: (
      <div className="w-full max-w-md">
        <LineChart
          prefix="$"
          labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"]}
          series={[
            { name: "Revenue", data: [1240, 1810, 1520, 2290, 2050, 2780, 3340] },
            { name: "Costs", data: [900, 1100, 1250, 1300, 1580, 1700, 1820] },
          ]}
        />
      </div>
    ),
    code: `import { LineChart } from "@ashutoshswamy/smoui";

<LineChart
  prefix="$"
  labels={["Jan", "Feb", "Mar"]}
  series={[{ name: "Revenue", data: [1240, 1810, 1520] }, { name: "Costs", data: [900, 1100, 1250] }]}
/>`,
    props: [
      { name: "series", type: "{ name: string; data: number[] }[]", description: "Up to 3 lines." },
      { name: "labels", type: "string[]", description: "One per point." },
      { name: "prefix / suffix", type: "string", description: "Wrap values, or pass `format`." },
      { name: "height", type: "number", default: "200", description: "Plot height in px." },
    ],
  },
  {
    slug: "hbar-chart",
    category: "Charts",
    name: "HBarChart",
    description: "Ranked horizontal bars that grow from the left in a wave.",
    demo: <div className="w-full max-w-sm"><HBarChart data={[{ label: "Design", value: 86 }, { label: "Motion", value: 72 }, { label: "Frontend", value: 64 }, { label: "Research", value: 41 }]} suffix="%" /></div>,
    code: `import { HBarChart } from "@ashutoshswamy/smoui";

<HBarChart data={[{ label: "Design", value: 86 }, { label: "Motion", value: 72 }]} suffix="%" />`,
    props: [
      { name: "data", type: "{ label: string; value: number }[]", description: "Rows." },
      { name: "prefix / suffix", type: "string", description: "Wrap values, or pass `format`." },
    ],
  },
  {
    slug: "funnel-chart",
    category: "Charts",
    name: "FunnelChart",
    description: "Conversion funnel. Bars open from the center in a cascade, each with its share of the step before.",
    demo: <FunnelChart data={[{ label: "Visited", value: 12400 }, { label: "Signed up", value: 4100 }, { label: "Activated", value: 2300 }, { label: "Paid", value: 780 }]} />,
    code: `import { FunnelChart } from "@ashutoshswamy/smoui";

<FunnelChart data={[{ label: "Visited", value: 12400 }, { label: "Signed up", value: 4100 }]} />`,
    props: [
      { name: "data", type: "{ label: string; value: number }[]", description: "Steps, widest first." },
      { name: "prefix / suffix", type: "string", description: "Wrap values, or pass `format`." },
    ],
  },
  {
    slug: "radar-chart",
    category: "Charts",
    name: "RadarChart",
    description: "The shape grows from the center on a spring. Point at an axis to swell its vertex and read the value.",
    demo: <RadarChart data={[{ label: "Speed", value: 82 }, { label: "Craft", value: 91 }, { label: "Range", value: 64 }, { label: "Focus", value: 77 }, { label: "Polish", value: 88 }]} />,
    code: `import { RadarChart } from "@ashutoshswamy/smoui";

<RadarChart data={[{ label: "Speed", value: 82 }, { label: "Craft", value: 91 }, { label: "Range", value: 64 }]} max={100} />`,
    props: [
      { name: "data", type: "{ label: string; value: number }[]", description: "3 or more axes." },
      { name: "max", type: "number", default: "100", description: "Value at the outer ring." },
      { name: "size", type: "number", default: "240", description: "Px." },
    ],
  },
  {
    slug: "stacked-bar-chart",
    category: "Charts",
    name: "StackedBarChart",
    description: "Columns rise in a wave. Point at one and the rest step back while a card breaks down its parts.",
    demo: (
      <div className="w-full max-w-md">
        <StackedBarChart series={["Web", "iOS", "Android"]} data={[{ label: "Jan", parts: [40, 22, 14] }, { label: "Feb", parts: [46, 26, 16] }, { label: "Mar", parts: [52, 24, 20] }, { label: "Apr", parts: [58, 30, 22] }, { label: "May", parts: [64, 34, 21] }]} />
      </div>
    ),
    code: `import { StackedBarChart } from "@ashutoshswamy/smoui";

<StackedBarChart series={["Web", "iOS"]} data={[{ label: "Jan", parts: [40, 22] }, { label: "Feb", parts: [46, 26] }]} />`,
    props: [
      { name: "data", type: "{ label: string; parts: number[] }[]", description: "One column each; parts line up with series." },
      { name: "series", type: "string[]", description: "Names for the parts, shown in the legend and card." },
      { name: "prefix / suffix", type: "string", description: "Wrap values, or pass `format`." },
    ],
  },
  {
    slug: "scatter-chart",
    category: "Charts",
    name: "ScatterChart",
    description: "Bubbles spring up on a tidy grid. Point at one and it swells, guides run to both axes, and a card reads out the values.",
    demo: (
      <div className="w-full max-w-md">
        <ScatterChart xLabel="Study" yLabel="Score" xSuffix="h" ySuffix="%" data={[{ label: "Ada", x: 4, y: 62, size: 3 }, { label: "Bo", x: 9, y: 78, size: 8 }, { label: "Cy", x: 14, y: 70, size: 5 }, { label: "Di", x: 18, y: 91, size: 9 }, { label: "Eli", x: 7, y: 45, size: 2 }, { label: "Fay", x: 12, y: 58, size: 4 }, { label: "Gus", x: 21, y: 84, size: 6 }]} />
      </div>
    ),
    code: `import { ScatterChart } from "@ashutoshswamy/smoui";

<ScatterChart xLabel="Hours" yLabel="Score" data={[{ label: "Ada", x: 4, y: 62, size: 3 }, { label: "Bo", x: 9, y: 78, size: 8 }]} />`,
    props: [
      { name: "data", type: "{ label; x; y; size? }[]", description: "Points. `size` scales the bubble." },
      { name: "xLabel / yLabel", type: "string", description: "Axis captions." },
      { name: "xSuffix / ySuffix", type: "string", description: "Unit on ticks and values, e.g. \"%\"." },
    ],
  },
  {
    slug: "treemap",
    category: "Charts",
    name: "Treemap",
    description: "Squarified so tiles stay close to square. Area equals value; point at one and it lifts while a card gives its share.",
    demo: (
      <div className="w-full max-w-md">
        <Treemap prefix="$" suffix="k" data={[{ label: "Subscriptions", value: 420 }, { label: "Services", value: 260 }, { label: "Templates", value: 150 }, { label: "Courses", value: 110 }, { label: "Ads", value: 70 }, { label: "Other", value: 40 }]} />
      </div>
    ),
    code: `import { Treemap } from "@ashutoshswamy/smoui";

<Treemap data={[{ label: "Subscriptions", value: 420 }, { label: "Services", value: 260 }]} />`,
    props: [
      { name: "data", type: "{ label: string; value: number }[]", description: "Tile area is proportional to value." },
      { name: "prefix / suffix", type: "string", description: "Wrap values, or pass `format`." },
    ],
  },
  {
    slug: "waterfall-chart",
    category: "Charts",
    name: "WaterfallChart",
    description: "Steps float on the running total: gains rise, losses drop, totals anchor to the floor.",
    demo: (
      <div className="w-full max-w-md">
        <WaterfallChart prefix="$" suffix="k" data={[{ label: "Start", value: 120, total: true }, { label: "New", value: 48 }, { label: "Upsell", value: 22 }, { label: "Churn", value: -31 }, { label: "Refunds", value: -9 }, { label: "End", value: 150, total: true }]} />
      </div>
    ),
    code: `import { WaterfallChart } from "@ashutoshswamy/smoui";

<WaterfallChart data={[{ label: "Start", value: 120, total: true }, { label: "Churn", value: -31 }, { label: "End", value: 89, total: true }]} />`,
    props: [
      { name: "data", type: "{ label; value; total? }[]", description: "Deltas from the running total. `total` draws from zero." },
      { name: "prefix / suffix", type: "string", description: "Wrap values, or pass `format`." },
    ],
  },
  {
    slug: "bullet-chart",
    category: "Charts",
    name: "BulletChart",
    description: "Progress against a goal. The bar fills on a spring, a tick marks the target, and rows that beat it turn solid.",
    demo: (
      <div className="w-full max-w-md">
        <BulletChart prefix="$" suffix="k" data={[{ label: "Revenue", value: 84, target: 70 }, { label: "Pipeline", value: 52, target: 80 }, { label: "Renewals", value: 91, target: 90 }]} />
      </div>
    ),
    code: `import { BulletChart } from "@ashutoshswamy/smoui";

<BulletChart data={[{ label: "Revenue", value: 84, target: 70 }, { label: "Pipeline", value: 52, target: 80 }]} />`,
    props: [
      { name: "data", type: "{ label; value; target; max? }[]", description: "One row each. `max` is the full track." },
      { name: "prefix / suffix", type: "string", description: "Wrap values, or pass `format`." },
    ],
  },
  {
    slug: "dumbbell-chart",
    category: "Charts",
    name: "DumbbellChart",
    description: "Before and after per row. The bar stretches between the dots, then the change lands in green or red.",
    demo: (
      <div className="w-full max-w-md">
        <DumbbellChart suffix="%" data={[{ label: "Onboarding", from: 42, to: 68 }, { label: "Checkout", from: 71, to: 64 }, { label: "Search", from: 55, to: 79 }, { label: "Settings", from: 33, to: 38 }]} />
      </div>
    ),
    code: `import { DumbbellChart } from "@ashutoshswamy/smoui";

<DumbbellChart fromLabel="Q1" toLabel="Q2" data={[{ label: "Onboarding", from: 42, to: 68 }]} />`,
    props: [
      { name: "data", type: "{ label; from; to }[]", description: "One row each." },
      { name: "fromLabel / toLabel", type: "string", default: '"Before" / "After"', description: "Legend names." },
      { name: "prefix / suffix", type: "string", description: "Wrap values, or pass `format`." },
    ],
  },
  {
    slug: "radial-bar-chart",
    category: "Charts",
    name: "RadialBarChart",
    description: "Concentric tracks, one per row, each sweeping to its value. Point at a row and its track swells.",
    demo: (
      <div className="w-full max-w-md">
        <RadialBarChart data={[{ label: "Move", value: 82 }, { label: "Exercise", value: 64 }, { label: "Stand", value: 91 }]} />
      </div>
    ),
    code: `import { RadialBarChart } from "@ashutoshswamy/smoui";

<RadialBarChart data={[{ label: "Move", value: 82 }, { label: "Stand", value: 91 }]} />`,
    props: [
      { name: "data", type: "{ label; value; max? }[]", description: "Outer ring first. `max` defaults to 100." },
      { name: "size", type: "number", default: "200", description: "Px." },
    ],
  },
  {
    slug: "segmented-bar",
    category: "Charts",
    name: "SegmentedBar",
    description: "One bar split by share, like a storage meter. Segments unfold in turn; point at one and it grows.",
    demo: (
      <div className="w-full max-w-md">
        <SegmentedBar suffix=" GB" data={[{ label: "Photos", value: 64 }, { label: "Apps", value: 38 }, { label: "Documents", value: 22 }, { label: "System", value: 14 }]} />
      </div>
    ),
    code: `import { SegmentedBar } from "@ashutoshswamy/smoui";

<SegmentedBar suffix=" GB" data={[{ label: "Photos", value: 64 }, { label: "Apps", value: 38 }]} />`,
    props: [
      { name: "data", type: "{ label: string; value: number }[]", description: "Segments, largest first." },
      { name: "prefix / suffix", type: "string", description: "Wrap values, or pass `format`." },
    ],
  },
  {
    slug: "popover",
    category: "Overlays",
    name: "Popover",
    description: "A panel anchored to its button. It grows from the button on a spring, flips when there is no room and closes on a press outside or Escape.",
    demo: (
      <Popover trigger="Share" triggerClassName="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg" side="bottom">
        <div className="font-semibold">Share this page</div>
        <p className="mt-1 opacity-70">Anyone with the link can view. Edits stay with you.</p>
        <button data-close className="mt-3 rounded-full bg-ink px-4 py-2 text-sm font-medium text-bg">Copy link</button>
      </Popover>
    ),
    code: `import { Popover } from "@ashutoshswamy/smoui";

<Popover trigger="Share">
  <p>Anyone with the link can view.</p>
  <button data-close>Copy link</button>
</Popover>`,
    props: [
      { name: "trigger / triggerClassName", type: "ReactNode / string", description: "The button that toggles it." },
      { name: "triggerStyle / triggerLabel", type: "CSSProperties / string", description: "Optional trigger styling and accessible name." },
      { name: "side / align", type: '"top" | "bottom" / "start" | "center" | "end"', default: '"bottom" / "start"', description: "Placement. It flips if it would leave the screen." },
      { name: "width", type: "number", default: "260", description: "Px." },
      { name: "open / onOpenChange", type: "boolean / (open) => void", description: "Controlled mode." },
      { name: "data-close", type: "attribute", description: "Put on any element inside to close the popover when it is clicked." },
    ],
  },
  {
    slug: "dropdown",
    category: "Overlays",
    name: "Dropdown",
    description: "A menu with one highlight that stretches between rows. Arrow keys, Home and End move it, Enter picks, Escape closes.",
    demo: (
      <Dropdown trigger="Actions" triggerClassName="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg" items={[
        { id: "edit", label: "Rename", icon: "document", shortcut: "R" },
        { id: "copy", label: "Duplicate", icon: "copy", shortcut: "D" },
        { id: "star", label: "Add to favorites", icon: "star" },
        { id: "del", label: "Delete", icon: "xMark", danger: true, separator: true },
      ]} />
    ),
    code: `import { Dropdown } from "@ashutoshswamy/smoui";

<Dropdown
  trigger="Actions"
  onSelect={(id) => run(id)}
  items={[{ id: "edit", label: "Rename", icon: "document" }, { id: "del", label: "Delete", danger: true, separator: true }]}
/>`,
    props: [
      { name: "items", type: "{ id; label; icon?; shortcut?; danger?; separator?; disabled? }[]", description: "Rows. Icons are Heroicon names." },
      { name: "onSelect", type: "(id: string) => void", description: "Called with the picked item id." },
      { name: "align", type: '"start" | "center" | "end"', default: '"start"', description: "Which edge of the button it lines up with." },
    ],
  },
  {
    slug: "hover-card",
    category: "Overlays",
    name: "HoverCard",
    description: "A card that opens when you rest on a name, stays while you move onto it and closes when you leave.",
    demo: (
      <p className="text-sm">Made by{" "}
        <HoverCard content={<div><div className="font-semibold">Mira Chen</div><p className="mt-1 opacity-70">Motion designer. Writes about springs and the feel of interfaces.</p></div>}>
          <a href="#" className="font-semibold underline decoration-line underline-offset-4">Mira Chen</a>
        </HoverCard>{" "}and a very small team.</p>
    ),
    code: `import { HoverCard } from "@ashutoshswamy/smoui";

<HoverCard content={<Profile />}>
  <a href="/mira">Mira Chen</a>
</HoverCard>`,
    props: [
      { name: "children", type: "ReactNode", description: "What you point at. Opens on focus too." },
      { name: "content", type: "ReactNode", description: "The card." },
      { name: "side / width / delay", type: '"top" | "bottom" / number / number', default: '"bottom" / 280 / 220', description: "Placement, px width, ms before opening." },
    ],
  },
  {
    slug: "lightbox",
    category: "Overlays",
    name: "Lightbox",
    description: "A grid of pictures. Click one and it grows out of its place into a viewer; swipe, use arrows or keys to move on.",
    demo: (
      <div className="w-full max-w-md"><Lightbox columns={3} images={[
        { alt: "Dawn", caption: "First light" }, { alt: "Harbor", caption: "Low tide" }, { alt: "Orchard", caption: "Late summer" },
        { alt: "Ridge", caption: "Above the cloud" }, { alt: "Market", caption: "Saturday" }, { alt: "Lagoon", caption: "Still water" },
      ]} /></div>
    ),
    code: `import { Lightbox } from "@ashutoshswamy/smoui";

<Lightbox columns={3} images={[{ src: "/a.jpg", alt: "Dawn", caption: "First light" }, { src: "/b.jpg", alt: "Harbor" }]} />`,
    props: [
      { name: "images", type: "{ src?; alt; caption? }[]", description: "Without `src` a mesh is drawn from `alt`." },
      { name: "columns", type: "number", default: "3", description: "Grid columns." },
    ],
  },
  {
    slug: "tour",
    category: "Overlays",
    name: "Tour",
    description: "A product tour. A spotlight glides from one element to the next, stretching on springs, with a card beside it.",
    demo: (
      <TourDemo />
    ),
    code: `import { Tour } from "@ashutoshswamy/smoui";

<Tour
  trigger="Start tour"
  steps={[
    { target: "#inbox", title: "Your inbox", body: "New messages land here first." },
    { target: "#reports", title: "Reports" },
  ]}
  onFinish={() => markSeen()}
/>`,
    props: [
      { name: "steps", type: "{ target: string; title: string; body?: string }[]", description: "`target` is a CSS selector. Each element is scrolled into view." },
      { name: "trigger / triggerClassName", type: "ReactNode / string", description: "Start button. Omit and use `open`." },
      { name: "open / onOpenChange / onFinish", type: "boolean / fn / fn", description: "Controlled mode and a callback for the last step." },
    ],
  },
  {
    slug: "masonry",
    category: "Layout",
    name: "Masonry",
    description: "Tiles of different heights packed into the shortest column, every column ending on the same line. They rise in one after another and glide to their new place when the column count changes.",
    demo: (
      <div className="w-full max-w-2xl"><Masonry minWidth={150} items={[
        { id: "m1", title: "Dawn", ratio: 1.3, tag: "New" }, { id: "m2", title: "Harbor", ratio: 0.8 }, { id: "m3", title: "Orchard", ratio: 1 },
        { id: "m4", title: "Ridge", ratio: 1.5 }, { id: "m5", title: "Market", ratio: 1.1 }, { id: "m6", title: "Lagoon", ratio: 0.9 }, { id: "m7", title: "Studio", ratio: 1.2 }, { id: "m8", title: "Quarry", ratio: 1.4 }, { id: "m9", title: "Canal", ratio: 0.85 }, { id: "m10", title: "Loft", ratio: 1.05 }, { id: "m11", title: "Pier", ratio: 1.25 },
      ]} /></div>
    ),
    code: `import { Masonry } from "@ashutoshswamy/smoui";

<Masonry minWidth={160} items={[{ id: "1", title: "Dawn", ratio: 1.3 }, { id: "2", title: "Harbor", ratio: 0.8 }]} />`,
    props: [
      { name: "items", type: "{ id; title; ratio; src?; tag? }[]", description: "`ratio` is height over width." },
      { name: "columns / minWidth", type: "number", default: "auto / 160", description: "Fixed count, or fit as many as minWidth allows." },
      { name: "gap", type: "number", default: "10", description: "Px." },
      { name: "flush", type: "boolean", default: "true", description: "Stretch each column's tiles slightly (up to 35%) so every column ends on the same line. Off leaves the bottom edge ragged." },
    ],
  },
  {
    slug: "sidebar",
    category: "Layout",
    name: "Sidebar",
    description: "A navigation rail that folds to icons. One accent pill stretches between pages, items group under headings, and the profile row shrinks to an avatar instead of vanishing.",
    demo: <SidebarDemo />,
    code: `import { Sidebar } from "@ashutoshswamy/smoui";

<Sidebar
  title="Studio"
  items={[
    { id: "home", label: "Home", icon: "home", section: "Workspace" },
    { id: "inbox", label: "Inbox", icon: "inbox", badge: 4 },
    { id: "team", label: "Team", icon: "users", section: "Manage" },
  ]}
  footer={(collapsed) => (collapsed ? <Avatar name="Mira Chen" /> : <ProfileRow />)}
  onChange={(id) => go(id)}
/>`,
    props: [
      { name: "items", type: "{ id; label; icon; badge?; section? }[]", description: "Icons are Heroicon names. section starts a group under that heading." },
      { name: "title", type: "ReactNode", description: "Brand line." },
      { name: "footer", type: "ReactNode | (collapsed: boolean) => ReactNode", description: "Pinned bottom slot. A function lets you show only an avatar when collapsed." },
      { name: "value / defaultValue / onChange", type: "string / string / (id) => void", description: "Active item." },
      { name: "defaultCollapsed / height", type: "boolean / number | string", default: "false / 420", description: "Start folded; panel height." },
    ],
  },
  {
    slug: "empty-state",
    category: "Layout",
    name: "EmptyState",
    description: "What to show when there is nothing yet. Cards fan out behind an icon, the text rises in and hovering spreads the cards.",
    demo: (
      <EmptyState icon="inbox" title="No messages yet" description="When someone writes to you, the conversation will show up here." action="Compose message" secondary="Learn more" />
    ),
    code: `import { EmptyState } from "@ashutoshswamy/smoui";

<EmptyState icon="inbox" title="No messages yet" description="Conversations show up here." action="Compose" onAction={() => compose()} />`,
    props: [
      { name: "title / description", type: "string", description: "Copy." },
      { name: "icon", type: "IconName", default: '"inbox"', description: "Heroicon name." },
      { name: "action / secondary", type: "string", description: "Button labels. Use onAction and onSecondary." },
      { name: "children", type: "ReactNode", description: "Replaces the built-in buttons." },
    ],
  },
  {
    slug: "tree",
    category: "Layout",
    name: "Tree",
    description: "A file tree. Folders open on a spring and the chevron turns. Arrow keys walk it: Right opens, Left closes, Enter selects.",
    demo: (
      <div className="w-full max-w-xs"><Tree defaultOpen={["src"]} defaultValue="button" nodes={[
        { id: "src", label: "src", children: [{ id: "components", label: "components", children: [{ id: "button", label: "button.tsx" }, { id: "card", label: "card.tsx" }] }, { id: "index", label: "index.ts" }] },
        { id: "public", label: "public", children: [{ id: "logo", label: "logo.svg" }] },
        { id: "pkg", label: "package.json" },
      ]} /></div>
    ),
    code: `import { Tree } from "@ashutoshswamy/smoui";

<Tree defaultOpen={["src"]} nodes={[{ id: "src", label: "src", children: [{ id: "index", label: "index.ts" }] }]} onChange={(id) => open(id)} />`,
    props: [
      { name: "nodes", type: "{ id; label; children? }[]", description: "Nodes with children are folders." },
      { name: "value / defaultValue / onChange", type: "string / string / (id) => void", description: "Selected file." },
      { name: "defaultOpen", type: "string[]", description: "Folder ids open on first render." },
    ],
  },
  {
    slug: "plan-picker",
    category: "Pricing",
    name: "PlanPicker",
    description: "Plans as a radio list. One tinted block glides to the chosen plan, the radio fills with a pop and arrow keys move the choice.",
    demo: (
      <div className="w-full max-w-sm"><PlanPicker defaultValue="pro" plans={[
        { id: "free", name: "Free", price: 0, description: "For trying it out" },
        { id: "pro", name: "Pro", price: 19, description: "Everything, for one person", badge: "Popular" },
        { id: "team", name: "Team", price: 49, description: "Shared workspace and roles" },
      ]} /></div>
    ),
    code: `import { PlanPicker } from "@ashutoshswamy/smoui";

<PlanPicker defaultValue="pro" plans={[{ id: "free", name: "Free", price: 0 }, { id: "pro", name: "Pro", price: 19, badge: "Popular" }]} onChange={(id) => setPlan(id)} />`,
    props: [
      { name: "plans", type: "{ id; name; price; description?; badge? }[]", description: "Price is a number in whole units." },
      { name: "value / defaultValue / onChange", type: "string / string / (id) => void", description: "Selected plan." },
      { name: "currency / period", type: "string", default: '"$" / "/mo"', description: "Price affixes." },
    ],
  },
  {
    slug: "seats-calculator",
    category: "Pricing",
    name: "SeatsCalculator",
    description: "Pick how many seats. The total rolls digit by digit, a discount slides in when a tier unlocks and a nudge says how many more seats earn the next.",
    demo: (
      <div className="w-full max-w-sm"><SeatsCalculator perSeat={12} defaultSeats={8} tiers={[{ from: 10, off: 10 }, { from: 25, off: 20 }, { from: 50, off: 30 }]} /></div>
    ),
    code: `import { SeatsCalculator } from "@ashutoshswamy/smoui";

<SeatsCalculator perSeat={12} defaultSeats={8} tiers={[{ from: 10, off: 10 }, { from: 25, off: 20 }]} onChange={(seats, total) => quote(seats, total)} />`,
    props: [
      { name: "perSeat", type: "number", description: "Price of one seat per period." },
      { name: "min / max / defaultSeats", type: "number", default: "1 / 500 / 5", description: "Seat limits and start." },
      { name: "tiers", type: "{ from; off }[]", description: "Volume discounts, lowest first. `off` is a percent." },
      { name: "currency / period", type: "string", default: '"$" / "/mo"', description: "Price affixes." },
    ],
  },
  {
    slug: "order-summary",
    category: "Pricing",
    name: "OrderSummary",
    description: "A checkout total. Type a promo code and a discount line slides in while the total rolls down; a wrong code shakes the field.",
    demo: (
      <div className="w-full max-w-sm"><OrderSummary taxRate={8} codes={{ SPRING20: 20, WELCOME10: 10 }} items={[{ label: "Pro plan, yearly", price: 190 }, { label: "Extra seats × 3", price: 108 }]} /><p className="mt-3 text-center text-xs opacity-50">Try SPRING20</p></div>
    ),
    code: `import { OrderSummary } from "@ashutoshswamy/smoui";

<OrderSummary taxRate={8} codes={{ SPRING20: 20 }} items={[{ label: "Pro plan", price: 190 }]} cta="Pay now" />`,
    props: [
      { name: "items", type: "{ label; price }[]", description: "Line items in whole units." },
      { name: "codes", type: "Record<string, number>", description: "Promo codes and the percent each takes off." },
      { name: "taxRate / currency / cta", type: "number / string / string", default: '0 / "$" / "Pay now"', description: "Tax percent and labels." },
    ],
  },
  {
    slug: "promo-banner",
    category: "Pricing",
    name: "PromoBanner",
    description: "A coupon-style offer. Big digits roll down to the deadline, a bar drains with the time left, the code copies with a confirmation, and dismissing it collapses it on a spring.",
    demo: (
      <div className="w-full max-w-3xl"><PromoBanner title="Spring sale: 30% off yearly plans" description="Applies to every plan until the timer runs out." code="SPRING30" cta="Claim offer" /></div>
    ),
    code: `import { PromoBanner } from "@ashutoshswamy/smoui";

<PromoBanner
  title="Spring sale: 30% off"
  description="Applies to every plan."
  code="SPRING30"
  endsAt="2026-12-01T00:00:00Z"
  cta="Claim offer"
  href="/pricing"
/>`,
    props: [
      { name: "title", type: "string", description: "The offer." },
      { name: "description", type: "string", description: "One supporting line under the title." },
      { name: "code", type: "string", description: "A promo code. Shown as a chip that copies and confirms." },
      { name: "endsAt / durationMs", type: "string / number", description: "ISO end date, or count down from mount." },
      { name: "cta / href", type: "string", default: '"Claim offer" / "#"', description: "Button." },
      { name: "dismissible", type: "boolean", default: "true", description: "Show a close button." },
    ],
  },
  {
    slug: "usage-meter",
    category: "Pricing",
    name: "UsageMeter",
    description: "Usage against a plan limit. The bar fills on a spring, splits by source, turns red past the limit and says what is left in plain words.",
    demo: (
      <div className="grid w-full max-w-sm gap-3"><UsageMeter label="Storage" used={62} limit={100} unit=" GB" breakdown={[{ label: "Photos", value: 38 }, { label: "Docs", value: 16 }, { label: "Other", value: 8 }]} /><UsageMeter label="API calls" used={9400} limit={10000} unit="" /><UsageMeter label="Seats" used={14} limit={10} unit=" seats" /></div>
    ),
    code: `import { UsageMeter } from "@ashutoshswamy/smoui";

<UsageMeter label="Storage" used={62} limit={100} unit=" GB" breakdown={[{ label: "Photos", value: 38 }, { label: "Docs", value: 24 }]} upgrade="Upgrade plan" />`,
    props: [
      { name: "label / used / limit", type: "string / number / number", description: "What is measured." },
      { name: "unit", type: "string", description: 'Appended to numbers, e.g. " GB".' },
      { name: "breakdown", type: "{ label; value }[]", description: "Splits the bar by source." },
      { name: "upgrade / href", type: "string", default: '"Upgrade plan" / "#"', description: "Shown past 80% or over the limit." },
    ],
  },
  {
    slug: "billing-toggle",
    category: "Pricing",
    name: "BillingToggle",
    description: "Monthly/yearly switch. The thumb stretches to the choice and a savings badge pops in on yearly.",
    demo: <BillingToggle />,
    code: `import { BillingToggle } from "@ashutoshswamy/smoui";

<BillingToggle saveLabel="Save 20%" onChange={(b) => setBilling(b)} />`,
    props: [
      { name: "value / defaultValue", type: '"monthly" | "yearly"', default: '"monthly"', description: "Controlled or initial value." },
      { name: "onChange", type: "(value: Billing) => void", description: "Called on change. Arrow keys switch." },
      { name: "saveLabel", type: "string", default: '"Save 20%"', description: "Badge shown beside Yearly. Empty hides it." },
    ],
  },
  {
    slug: "pricing-card",
    category: "Pricing",
    name: "PricingCard",
    description: "One plan card. Price rolls with billing, features tick in on scroll, the featured card sits on grainy mesh.",
    demo: <PricingCardsDemo />,
    code: `import { PricingCard, BillingToggle } from "@ashutoshswamy/smoui";

<PricingCard
  featured
  badge="Most popular"
  name="Studio"
  monthly={39}
  yearly={31}
  billing={billing}
  features={["Unlimited projects", "Priority support"]}
  onSelect={checkout}
/>`,
    props: [
      { name: "name / description", type: "string", description: "Plan heading." },
      { name: "monthly / yearly", type: "number", description: "Per-month price. yearly is the per-month price when billed yearly." },
      { name: "billing", type: '"monthly" | "yearly"', default: '"monthly"', description: "Which price to show. Pair with BillingToggle." },
      { name: "features", type: "string[]", description: "Feature list." },
      { name: "featured / palette / badge", type: "boolean / number / string", description: "Mesh background, mesh colors 0-7, corner badge." },
      { name: "cta / onSelect", type: "string / () => void", description: "Button label and handler." },
    ],
  },
  {
    slug: "pricing-slider",
    category: "Pricing",
    name: "PricingSlider",
    description: "Usage-based pricing. Drag the jelly thumb through tiers; the label rides its bubble and the price rolls.",
    demo: (
      <PricingSlider
        title="API plan"
        features={["99.9% uptime", "Email support", "Usage dashboard"]}
        steps={[
          { label: "10k requests", price: 9 },
          { label: "50k requests", price: 29 },
          { label: "250k requests", price: 79 },
          { label: "1M requests", price: 199 },
          { label: "5M requests", price: 449 },
        ]}
      />
    ),
    code: `import { PricingSlider } from "@ashutoshswamy/smoui";

<PricingSlider
  steps={[{ label: "10k requests", price: 9 }, { label: "50k requests", price: 29 }]}
  features={["Usage dashboard"]}
  onSelect={(step) => checkout(step)}
/>`,
    props: [
      { name: "steps", type: "{ label: string; price: number }[]", description: "Tiers, smallest first. price is per month." },
      { name: "title / features / cta", type: "ReactNode / string[] / string", description: "Card content." },
      { name: "onSelect", type: "(step: PricingStep) => void", description: "Called with the chosen tier." },
    ],
  },
  {
    slug: "plan-compare",
    category: "Pricing",
    name: "PlanCompare",
    description: "Feature comparison. One column highlight stretches to the column you point at; rows and ticks cascade in.",
    demo: (
      <PlanCompare
        plans={["Free", "Pro", "Team"]}
        featured={1}
        rows={[
          { feature: "Projects", values: ["3", "Unlimited", "Unlimited"] },
          { feature: "Custom domains", values: [false, true, true] },
          { feature: "Version history", values: [false, "30 days", "1 year"] },
          { feature: "Shared workspace", values: [false, false, true] },
          { feature: "Priority support", values: [false, true, true] },
        ]}
      />
    ),
    code: `import { PlanCompare } from "@ashutoshswamy/smoui";

<PlanCompare
  plans={["Free", "Pro", "Team"]}
  featured={1}
  rows={[
    { feature: "Projects", values: ["3", "Unlimited", "Unlimited"] },
    { feature: "Custom domains", values: [false, true, true] },
  ]}
/>`,
    props: [
      { name: "plans", type: "string[]", description: "Column headings." },
      { name: "rows", type: "{ feature: string; values: (boolean | string)[] }[]", description: "One value per plan: true, false or text." },
      { name: "featured", type: "number", default: "1", description: "Column that holds the highlight until you point at another." },
    ],
  },
  {
    slug: "chat-message",
    category: "AI",
    name: "ChatMessage",
    description: "A chat turn. Yours is a soft bubble; the assistant types, streams its reply, then reveals its actions.",
    demo: (
      <div className="grid w-full max-w-sm gap-5">
        <ChatMessage role="user" text="Give me three words for a calm interface." />
        <ChatMessage role="assistant" typingMs={1200} actions text="Quiet, unhurried, precise. Motion should explain a change and then get out of the way." />
      </div>
    ),
    code: `import { ChatMessage } from "@ashutoshswamy/smoui";

<ChatMessage role="user" text="Give me three words." />
<ChatMessage role="assistant" typingMs={1200} actions text="Quiet, unhurried, precise." />`,
    props: [
      { name: "role", type: '"user" | "assistant"', description: "Who is speaking." },
      { name: "text", type: "string", description: "Message text." },
      { name: "typingMs", type: "number", default: "0", description: "Assistant only: show typing dots first, then stream." },
      { name: "speed / actions", type: "number / boolean", default: "55 / false", description: "Characters per second, and whether to show the action row once done." },
    ],
  },
  {
    slug: "prompt-input",
    category: "AI",
    name: "PromptInput",
    description: "Composer that grows with the text. Send wakes when there is something to send and morphs into stop while a reply runs.",
    demo: <PromptInput simulateMs={2600} placeholder="Ask anything" />,
    code: `import { PromptInput } from "@ashutoshswamy/smoui";

<PromptInput
  onSend={async (text) => { await ask(text); }}
  onStop={() => abort()}
/>`,
    props: [
      { name: "onSend", type: "(text: string) => Promise<unknown> | void", description: "Called on Enter or the send button. A returned promise holds the loading state." },
      { name: "onStop", type: "() => void", description: "Called when stop is pressed." },
      { name: "loading", type: "boolean", description: "Controlled loading state." },
      { name: "simulateMs", type: "number", default: "0", description: "For demos: with no onSend, stay loading this long." },
    ],
  },
  {
    slug: "thinking-panel",
    category: "AI",
    name: "ThinkingPanel",
    description: "Reasoning disclosure. It shimmers and reveals lines while thinking, then folds into Thought for Ns.",
    demo: <ThinkingPanel loop steps={["Reading the request", "Comparing three layouts", "Checking contrast in both themes", "Drafting the answer"]} />,
    code: `import { ThinkingPanel } from "@ashutoshswamy/smoui";

<ThinkingPanel steps={["Reading the request", "Drafting the answer"]} status={done ? "done" : "thinking"} />`,
    props: [
      { name: "steps", type: "string[]", description: "Reasoning lines, revealed one by one." },
      { name: "status", type: '"thinking" | "done"', description: "Controlled state. Without it the panel plays itself." },
      { name: "stepEvery / loop", type: "number / boolean", default: "1.1 / false", description: "Seconds between lines; replay for demos." },
    ],
  },
  {
    slug: "tool-steps",
    category: "AI",
    name: "ToolSteps",
    description: "Agent tool-call log. A spinner turns into a drawn check, the connector fills, details fade in.",
    demo: <ToolSteps loop steps={[{ label: "Search the docs", detail: "search(\"spring easing\")" }, { label: "Read 3 pages", detail: "fetch x3" }, { label: "Write the summary", detail: "162 tokens" }]} />,
    code: `import { ToolSteps } from "@ashutoshswamy/smoui";

<ToolSteps active={step} steps={[{ label: "Search the docs", detail: "search()" }, { label: "Write the summary" }]} />`,
    props: [
      { name: "steps", type: "{ label: string; detail?: string }[]", description: "Steps in order." },
      { name: "active", type: "number", description: "Controlled index of the running step; earlier ones are done. Without it the list plays itself." },
      { name: "stepEvery / loop", type: "number / boolean", default: "1.2 / false", description: "Seconds per step; replay for demos." },
    ],
  },
  {
    slug: "suggestion-chips",
    category: "AI",
    name: "SuggestionChips",
    description: "Prompt suggestions that float in one after another. Picking one pops it and the rest step back.",
    demo: <SuggestionChips suggestions={["Summarise this page", "Write a haiku", "Explain springs", "Plan my week"]} />,
    code: `import { SuggestionChips } from "@ashutoshswamy/smoui";

<SuggestionChips suggestions={["Summarise this page", "Write a haiku"]} onPick={(t) => send(t)} />`,
    props: [
      { name: "suggestions", type: "string[]", description: "Chip labels." },
      { name: "onPick", type: "(text: string) => void", description: "Called when one is chosen." },
    ],
  },
  {
    slug: "ai-orb",
    category: "AI",
    name: "AiOrb",
    description: "A living orb for voice and agent states: breathes, swells with sound, turns while thinking.",
    demo: <OrbDemo />,
    code: `import { AiOrb } from "@ashutoshswamy/smoui";

<AiOrb state="listening" size={110} level={micLevel} />`,
    props: [
      { name: "state", type: '"idle" | "listening" | "thinking" | "speaking"', default: '"idle"', description: "Current state." },
      { name: "level", type: "number", description: "Real audio level 0-1. Without it a gentle simulated level is used." },
      { name: "size / palette", type: "number", default: "120 / 6", description: "Diameter in px and mesh colors 0-7." },
    ],
  },
  {
    slug: "message-actions",
    category: "AI",
    name: "MessageActions",
    description: "Copy, thumbs up, thumbs down, regenerate. The copy icon turns to a check, thumbs fill and pop, regenerate spins.",
    demo: <MessageActions text="Quiet, unhurried, precise." />,
    code: `import { MessageActions } from "@ashutoshswamy/smoui";

<MessageActions text={reply} onFeedback={(v) => rate(v)} onRegenerate={() => retry()} />`,
    props: [
      { name: "text", type: "string", description: "Text copied by the copy button." },
      { name: "onFeedback", type: '(value: "up" | "down" | null) => void', description: "Called on vote; picking one clears the other." },
      { name: "onRegenerate", type: "() => void", description: "Called on regenerate." },
    ],
  },
  {
    slug: "typing-indicator",
    category: "AI",
    name: "TypingIndicator",
    description: "Three dots that bounce in a wave.",
    demo: <TypingIndicator />,
    code: `import { TypingIndicator } from "@ashutoshswamy/smoui";

<TypingIndicator />`,
    props: [
      { name: "size", type: "number", default: "7", description: "Dot size in px." },
      { name: "bubble", type: "boolean", default: "true", description: "Wrap the dots in a pill." },
    ],
  },
  {
    slug: "shimmer-text",
    category: "AI",
    name: "ShimmerText",
    description: "Text with a light sweeping across it, the working-on-it look.",
    demo: <ShimmerText text="Thinking through your question…" className="text-xl font-medium" />,
    code: `import { ShimmerText } from "@ashutoshswamy/smoui";

<ShimmerText text="Thinking through your question…" className="text-xl font-medium" />`,
    props: [
      { name: "text", type: "string", description: "Text to shimmer." },
      { name: "duration", type: "number", default: "1.8", description: "Seconds per sweep." },
    ],
  },
  {
    slug: "stateful-button",
    category: "Buttons",
    name: "StatefulButton",
    description: "Submit button that morphs through saving, saved and failed. It resizes on a transform and swaps its label with a blur.",
    demo: <StatefulButtonDemo />,
    code: `import { StatefulButton } from "@ashutoshswamy/smoui";

<StatefulButton
  className="rounded-full bg-black px-6 py-3 text-white"
  onClick={() => api.save()} // resolve: success, reject: error
>
  Save changes
</StatefulButton>`,
    props: [
      { name: "children", type: "ReactNode", description: "Idle label." },
      { name: "onClick", type: "() => void | Promise<unknown>", description: "Return a promise. Resolves to success, rejects to error." },
      { name: "loadingLabel", type: "ReactNode", default: '"Saving"', description: "Label while the promise is pending." },
      { name: "successLabel", type: "ReactNode", default: '"Saved"', description: "Label after it resolves." },
      { name: "errorLabel", type: "ReactNode", default: '"Failed"', description: "Label after it rejects." },
      { name: "resetMs", type: "number", default: "1800", description: "Time before it returns to idle." },
    ],
  },
  {
    slug: "fill-button",
    category: "Buttons",
    name: "FillButton",
    description: "The fill floods in from the edge your pointer entered and drains out through the edge it left by.",
    demo: <FillButton>Start a project</FillButton>,
    code: `import { FillButton } from "@ashutoshswamy/smoui";

<FillButton onClick={start}>Start a project</FillButton>`,
    props: [
      { name: "children", type: "ReactNode", description: "Button content. Shown twice, once per fill state." },
      { name: "onClick", type: "() => void", description: "Click handler." },
    ],
  },
  {
    slug: "arrow-button",
    category: "Buttons",
    name: "ArrowButton",
    description: "On hover the arrow exits right as a second one enters from the left, and the chip swells.",
    demo: <ArrowButton>View components</ArrowButton>,
    code: `import { ArrowButton } from "@ashutoshswamy/smoui";

<ArrowButton onClick={go}>View components</ArrowButton>`,
    props: [
      { name: "children", type: "ReactNode", description: "Label." },
      { name: "onClick", type: "() => void", description: "Click handler." },
    ],
  },
  {
    slug: "segmented-control",
    category: "Inputs",
    name: "SegmentedControl",
    description: "Radio group as a sliding pill. One pill glides between segments; arrow keys move and select.",
    demo: (
      <SegmentedControl
        label="View"
        options={[{ value: "day", label: "Day" }, { value: "week", label: "Week" }, { value: "month", label: "Month" }]}
        defaultValue="week"
      />
    ),
    code: `import { SegmentedControl } from "@ashutoshswamy/smoui";

<SegmentedControl
  label="View"
  options={[{ value: "day", label: "Day" }, { value: "week", label: "Week" }]}
  onChange={setView}
/>`,
    props: [
      { name: "options", type: "{ value: string; label: string }[]", description: "Segments." },
      { name: "value", type: "string", description: "Controlled value." },
      { name: "defaultValue", type: "string", description: "Initial value when uncontrolled. Defaults to the first option." },
      { name: "onChange", type: "(value: string) => void", description: "Called on change." },
      { name: "label", type: "string", description: "Accessible name." },
    ],
  },
  {
    slug: "checkbox",
    category: "Inputs",
    name: "Checkbox",
    description: "Box squashes on press, fills with the accent and draws its tick in.",
    demo: <Checkbox defaultChecked>Send me release notes</Checkbox>,
    code: `import { Checkbox } from "@ashutoshswamy/smoui";

<Checkbox onChange={setSubscribed}>Send me release notes</Checkbox>`,
    props: [
      { name: "children", type: "ReactNode", description: "Label. Clicking it toggles too." },
      { name: "checked", type: "boolean", description: "Controlled state." },
      { name: "defaultChecked", type: "boolean", default: "false", description: "Initial state when uncontrolled." },
      { name: "onChange", type: "(checked: boolean) => void", description: "Called on toggle." },
    ],
  },
  {
    slug: "range-slider",
    category: "Inputs",
    name: "RangeSlider",
    description: "Two thumbs that cannot cross. They grow while held and lift a value bubble.",
    demo: <RangeSliderDemo />,
    code: `import { RangeSlider } from "@ashutoshswamy/smoui";

<RangeSlider label="Price" defaultValue={[20, 70]} format={(v) => "$" + v} onChange={([lo, hi]) => filter(lo, hi)} />`,
    props: [
      { name: "value", type: "[number, number]", description: "Controlled range." },
      { name: "defaultValue", type: "[number, number]", default: "[25, 75]", description: "Initial range when uncontrolled." },
      { name: "min / max", type: "number", default: "0 / 100", description: "Bounds." },
      { name: "step", type: "number", default: "1", description: "Snap increment." },
      { name: "format", type: "(value: number) => string", description: "Text for the value bubble." },
      { name: "onChange", type: "(value: [number, number]) => void", description: "Called as either thumb moves." },
      { name: "label", type: "string", description: "Accessible name prefix." },
    ],
  },
  {
    slug: "counted-textarea",
    category: "Inputs",
    name: "CountedTextarea",
    description: "Auto-growing textarea with a ring that fills toward the limit. It never blocks typing: past the limit the ring turns red.",
    demo: <div className="w-full max-w-sm"><CountedTextarea label="Bio" limit={120} placeholder="Tell people what you make" /></div>,
    code: `import { CountedTextarea } from "@ashutoshswamy/smoui";

<CountedTextarea label="Bio" limit={120} placeholder="Tell people what you make" />`,
    props: [
      { name: "label", type: "string", description: "Visible label." },
      { name: "limit", type: "number", default: "280", description: "Character budget." },
      { name: "...rest", type: "TextareaHTMLAttributes", description: "Native textarea props. Ref forwarded." },
    ],
  },
  {
    slug: "breadcrumbs",
    category: "Navigation",
    name: "Breadcrumbs",
    description: "A trail that folds its middle into an ellipsis. Press it and the hidden crumbs spring out in order.",
    demo: <Breadcrumbs items={[{ label: "Home" }, { label: "Components" }, { label: "Navigation" }, { label: "Inputs" }, { label: "Breadcrumbs" }]} />,
    code: `import { Breadcrumbs } from "@ashutoshswamy/smoui";

<Breadcrumbs
  items={[
    { label: "Home", href: "/" },
    { label: "Components", href: "/components" },
    { label: "Navigation", href: "/components/navigation" },
    { label: "Breadcrumbs" },
  ]}
/>`,
    props: [
      { name: "items", type: "{ label: string; href?: string }[]", description: "Trail, first to current. The last item is the current page. Folds when there are more than three." },
    ],
  },
  {
    slug: "stepper",
    category: "Navigation",
    name: "Stepper",
    description: "Progress steps. The bar between them fills on a spring, finished steps draw a tick, and you can click back to them.",
    demo: <div className="w-full max-w-lg"><Stepper steps={["Account", "Plan", "Payment", "Done"]} defaultCurrent={1} /></div>,
    code: `import { Stepper } from "@ashutoshswamy/smoui";

<Stepper steps={["Account", "Plan", "Payment", "Done"]} current={step} onChange={setStep} />`,
    props: [
      { name: "steps", type: "string[]", description: "Step labels." },
      { name: "current", type: "number", description: "Controlled, zero-based current step." },
      { name: "defaultCurrent", type: "number", default: "0", description: "Initial step when uncontrolled." },
      { name: "onChange", type: "(step: number) => void", description: "Called when you click back to a finished step." },
    ],
  },
  {
    slug: "pagination",
    category: "Navigation",
    name: "Pagination",
    description: "One accent pill slides to the page you pick. Long lists fold into ellipses that follow the current page.",
    demo: <Pagination total={24} defaultPage={6} />,
    code: `import { Pagination } from "@ashutoshswamy/smoui";

<Pagination total={24} page={page} onChange={setPage} />`,
    props: [
      { name: "total", type: "number", description: "Number of pages." },
      { name: "page", type: "number", description: "Controlled, 1-based current page." },
      { name: "defaultPage", type: "number", default: "1", description: "Initial page when uncontrolled." },
      { name: "onChange", type: "(page: number) => void", description: "Called on change." },
    ],
  },
  {
    slug: "tab-bar",
    category: "Navigation",
    name: "TabBar",
    description: "Icon bar where the active tab grows to reveal its label and its icon pops. Arrow keys move between tabs and badges bounce in.",
    demo: (
      <TabBar
        items={[
          { id: "home", label: "Home", icon: <HomeIcon {...iw} /> },
          { id: "search", label: "Explore", icon: <MapIcon {...iw} /> },
          { id: "inbox", label: "Inbox", icon: <EnvelopeIcon {...iw} />, badge: 3 },
          { id: "settings", label: "Settings", icon: <Cog6ToothIcon {...iw} /> },
        ]}
      />
    ),
    code: `import { TabBar } from "@ashutoshswamy/smoui";

<TabBar
  items={[
    { id: "home", label: "Home", icon: <HomeIcon /> },
    { id: "inbox", label: "Inbox", icon: <EnvelopeIcon /> },
  ]}
  onChange={setTab}
/>`,
    props: [
      { name: "items", type: "{ id: string; label: string; icon: ReactNode; badge?: number | boolean }[]", description: "Tabs. Icons use currentColor. A badge shows a count (9+ past nine) or a plain mark on tabs that are not active." },
      { name: "value / defaultValue", type: "string", description: "Active id, controlled or initial. Defaults to the first." },
      { name: "onChange", type: "(id: string) => void", description: "Called on change, including arrow-key moves." },
      { name: "label", type: "string", default: "\"Tabs\"", description: "Accessible name of the bar." },
    ],
  },
  {
    slug: "flyout-nav",
    category: "Navigation",
    name: "FlyoutNav",
    description: "One panel that follows you. Move between items and it glides sideways and resizes to the new content while the content cross-fades.",
    demo: (
      <div className="flex min-h-[260px] w-full items-start justify-center">
        <FlyoutNav
          items={[
            { id: "product", label: "Product", panel: (
              <ul className="grid w-[300px] gap-1 p-3 text-sm">
                {[["Components", "Animated, accessible, copy-in."], ["Motion tokens", "Spring presets you can tune."], ["Theming", "Set a few CSS variables."]].map(([t, d]) => (
                  <li key={t} className="rounded-xl p-3"><span className="block font-semibold">{t}</span><span className="block opacity-60">{d}</span></li>
                ))}
              </ul>
            ) },
            { id: "docs", label: "Docs", panel: (
              <ul className="grid w-[200px] gap-1 p-3 text-sm">
                {["Install", "Usage", "Reduced motion"].map((t) => <li key={t} className="rounded-xl p-3 font-semibold">{t}</li>)}
              </ul>
            ) },
            { id: "pricing", label: "Pricing", href: "#" },
          ]}
        />
      </div>
    ),
    code: `import { FlyoutNav } from "@ashutoshswamy/smoui";

<FlyoutNav
  items={[
    { id: "product", label: "Product", panel: <ProductMenu /> },
    { id: "docs", label: "Docs", panel: <DocsMenu /> },
    { id: "pricing", label: "Pricing", href: "/pricing" },
  ]}
/>`,
    props: [
      { name: "items", type: "{ id: string; label: string; panel?: ReactNode; href?: string }[]", description: "Items with a panel open it on hover, focus or click. Items without one are plain links." },
    ],
  },
  {
    slug: "split-text",
    category: "Text",
    name: "SplitText",
    description: "Letters rise out of a mask one after another on a spring, turning slightly as they land.",
    demo: <SplitText text="Motion with a point of view" className="text-3xl font-semibold tracking-tight" />,
    code: `import { SplitText } from "@ashutoshswamy/smoui";

<SplitText text="Motion with a point of view" className="text-3xl font-semibold" />`,
    props: [
      { name: "text", type: "string", description: "Text to reveal." },
      { name: "by", type: '"chars" | "words"', default: '"chars"', description: "Animate letters or whole words." },
      { name: "stagger", type: "number", default: "0.022", description: "Seconds between pieces." },
      { name: "replayOnHover", type: "boolean", default: "false", description: "Replay when the pointer enters." },
    ],
  },
  {
    slug: "text-highlight",
    category: "Text",
    name: "TextHighlight",
    description: "A marker pen that swipes behind chosen phrases as the text scrolls into view, one after another.",
    demo: <p className="max-w-xs text-xl font-medium leading-snug tracking-tight"><TextHighlight text="Design is how it works, and motion is how it feels." marks={["how it works", "how it feels"]} /></p>,
    code: `import { TextHighlight } from "@ashutoshswamy/smoui";

<TextHighlight text="Design is how it works, and motion is how it feels." marks={["how it works", "how it feels"]} />`,
    props: [
      { name: "text", type: "string", description: "Full text." },
      { name: "marks", type: "string[]", description: "Substrings to highlight, in order." },
      { name: "color", type: "string", description: "Marker color. Defaults to a soft tone of the accent." },
    ],
  },
  {
    slug: "scroll-fill-text",
    category: "Text",
    name: "ScrollFillText",
    description: "Words light up one by one as you scroll past, like ink reaching the page.",
    demo: <ScrollFillText autoplay className="max-w-xs text-2xl font-semibold leading-snug tracking-tight" text="Every component here earns its place by saying something with motion, then getting out of the way." />,
    code: `import { ScrollFillText } from "@ashutoshswamy/smoui";

<ScrollFillText className="text-3xl font-semibold" text="Every component earns its place." />`,
    props: [
      { name: "text", type: "string", description: "Text to fill." },
      { name: "progress", type: "number", description: "Controlled 0-1. Without it, scroll position drives the fill." },
      { name: "autoplay", type: "boolean", default: "false", description: "For demos: loop the fill on its own." },
    ],
  },
  {
    slug: "slot-text",
    category: "Text",
    name: "SlotText",
    description: "Each letter is a slot reel that spins through random letters and lands on the right one, left to right.",
    demo: <SlotText text="Lucky draw" className="text-4xl font-semibold tracking-tight" />,
    code: `import { SlotText } from "@ashutoshswamy/smoui";

<SlotText text="Lucky draw" className="text-4xl font-semibold" />`,
    props: [
      { name: "text", type: "string", description: "Final text." },
      { name: "spins", type: "number", default: "7", description: "Rows each letter spins through." },
      { name: "replayOnHover", type: "boolean", default: "true", description: "Replay when the pointer enters." },
    ],
  },
  {
    slug: "flow-text",
    category: "Text",
    name: "FlowText",
    description: "Text filled with a slowly flowing gradient. The ends match, so the loop never jumps.",
    demo: <FlowText text="Fluid by default" className="text-4xl font-semibold tracking-tight" />,
    code: `import { FlowText } from "@ashutoshswamy/smoui";

<FlowText text="Fluid by default" className="text-4xl font-semibold" />`,
    props: [
      { name: "text", type: "string", description: "Text to fill." },
      { name: "colors", type: "string[]", description: "Gradient stops. Defaults to tones of the accent." },
      { name: "duration", type: "number", default: "6", description: "Seconds per loop." },
    ],
  },
  {
    slug: "typewriter",
    category: "Text",
    name: "Typewriter",
    description: "Types a phrase, holds it, deletes it, then the next. The caret blinks only while it waits.",
    demo: <p className="text-2xl font-semibold tracking-tight">We build <Typewriter phrases={["calm interfaces.", "springy buttons.", "details that last."]} /></p>,
    code: `import { Typewriter } from "@ashutoshswamy/smoui";

<p>We build <Typewriter phrases={["calm interfaces.", "springy buttons."]} /></p>`,
    props: [
      { name: "phrases", type: "string[]", description: "Phrases to cycle through." },
      { name: "typeSpeed / deleteSpeed", type: "number", default: "14 / 30", description: "Characters per second." },
      { name: "hold", type: "number", default: "1.6", description: "Seconds to hold a finished phrase." },
    ],
  },
  {
    slug: "proximity-text",
    category: "Text",
    name: "ProximityText",
    description: "Letters swell and lift as the cursor nears them, strongest under the pointer, and settle on springs.",
    demo: <ProximityText text="Come a little closer" className="text-3xl font-semibold tracking-tight" />,
    code: `import { ProximityText } from "@ashutoshswamy/smoui";

<ProximityText text="Come a little closer" className="text-3xl font-semibold" />`,
    props: [
      { name: "text", type: "string", description: "Text to animate." },
      { name: "radius", type: "number", default: "90", description: "Distance in px at which letters react." },
      { name: "scale", type: "number", default: "1.35", description: "Largest vertical scale a letter reaches." },
    ],
  },
  {
    slug: "underline-link",
    category: "Text",
    name: "UnderlineLink",
    description: "The underline draws in from the left and leaves out the right, so it always travels the way you moved.",
    demo: <UnderlineLink href="#" arrow className="text-lg font-medium">Read the changelog</UnderlineLink>,
    code: `import { UnderlineLink } from "@ashutoshswamy/smoui";

<UnderlineLink href="/changelog" arrow>Read the changelog</UnderlineLink>`,
    props: [
      { name: "arrow", type: "boolean", default: "false", description: "Arrow that nudges forward on hover." },
      { name: "...anchor props", type: "AnchorHTMLAttributes", description: "href, target and the rest pass through." },
    ],
  },
  {
    slug: "velocity-marquee",
    category: "Text",
    name: "VelocityMarquee",
    description: "Big text that drifts on its own, speeds up and slants with page scroll, and reverses when you scroll back.",
    demo: <div className="w-full overflow-hidden"><VelocityMarquee text="Scroll with intent  /  Motion that listens  /  " className="text-5xl font-semibold tracking-tighter" /></div>,
    code: `import { VelocityMarquee } from "@ashutoshswamy/smoui";

<VelocityMarquee text="Scroll with intent  /  " className="text-6xl font-semibold" />`,
    props: [
      { name: "text", type: "string", description: "Line to repeat." },
      { name: "speed", type: "number", default: "60", description: "Base drift in px per second." },
    ],
  },
  {
    slug: "ripple",
    category: "Effects",
    name: "Ripple",
    description: "Wrap any surface. A press sends a soft circle out from the exact point of contact.",
    demo: <Ripple className="grid h-32 w-full max-w-sm cursor-pointer place-items-center rounded-[20px] bg-surface text-sm font-medium">Press anywhere</Ripple>,
    code: `import { Ripple } from "@ashutoshswamy/smoui";

<Ripple className="rounded-2xl bg-neutral-100 p-8">Press anywhere</Ripple>`,
    props: [
      { name: "children", type: "ReactNode", description: "The surface. Needs a rounded class on Ripple itself to clip to." },
      { name: "color", type: "string", default: '"currentColor"', description: "Ripple colour, drawn at low strength." },
    ],
  },
  {
    slug: "confetti",
    category: "Effects",
    name: "Confetti",
    description: "Button that throws flat confetti on press. Pieces fly out, tumble, then fall and fade.",
    demo: <Confetti className="rounded-full bg-ink px-6 py-3 font-medium text-bg">Celebrate</Confetti>,
    code: `import { Confetti } from "@ashutoshswamy/smoui";

<Confetti className="rounded-full bg-black px-6 py-3 text-white" onClick={ship}>
  Ship it
</Confetti>`,
    props: [
      { name: "children", type: "ReactNode", description: "Button content." },
      { name: "count", type: "number", default: "26", description: "Pieces per burst." },
      { name: "colors", type: "string[]", description: "Piece colours." },
      { name: "onClick", type: "() => void", description: "Click handler." },
    ],
  },
  {
    slug: "reveal",
    category: "Effects",
    name: "Reveal",
    description: "Content arrives as it scrolls into view: rising, wiping open like a mask, or growing. Children arriving together are staggered; ones that scroll in later start fresh. Readable without scripting.",
    demo: <RevealDemo />,
    code: `import { Reveal } from "@ashutoshswamy/smoui";

<Reveal effect="clip" direction="up" stagger={0.08}>
  <Card /><Card /><Card />
</Reveal>`,
    props: [
      { name: "children", type: "ReactNode", description: "Each direct child reveals in turn." },
      { name: "effect", type: '"rise" | "clip" | "scale"', default: '"rise"', description: "Rise travels in, clip wipes open like a mask (crisp, no blur), scale grows from slightly smaller." },
      { name: "direction", type: '"up" | "down" | "left" | "right" | "none"', default: '"up"', description: "Edge rise comes from, or the way clip wipes." },
      { name: "stagger", type: "number", default: "0.08", description: "Seconds between children that arrive together. Later arrivals start fresh." },
      { name: "distance", type: "number", default: "24", description: "Travel in px for rise." },
      { name: "blur", type: "boolean", default: "true", description: "Start soft and sharpen (rise and scale). Turn off for large blocks." },
      { name: "delay / maxDelay", type: "number", default: "0 / 0.6", description: "Seconds before the first child, and the longest any child waits." },
      { name: "amount", type: "number", default: "0.25", description: "Share of a child that must be visible first." },
      { name: "margin", type: "string", default: '"0px 0px -8% 0px"', description: "IntersectionObserver rootMargin. The default waits until a child is a little inside the viewport." },
      { name: "repeat", type: "boolean", default: "false", description: "Replay on every re-entry." },
    ],
  },
  {
    slug: "scroll-progress",
    category: "Effects",
    name: "ScrollProgress",
    description: "Ring that pops in as you scroll, counts the percent read, turns green at the end and becomes a back-to-top arrow on hover. Also a thin bar variant.",
    demo: <ScrollProgressDemo />,
    code: `import { ScrollProgress } from "@ashutoshswamy/smoui";

<div className="fixed bottom-6 right-6">
  <ScrollProgress />
</div>`,
    props: [
      { name: "container", type: "RefObject<HTMLElement>", description: "Scroll container. Omit to follow the page." },
      { name: "variant", type: '"ring" | "bar"', default: '"ring"', description: "Back-to-top ring or full-width reading bar." },
      { name: "label", type: "string", default: '"Back to top"', description: "Accessible name." },
    ],
  },
  {
    slug: "aurora",
    category: "Effects",
    name: "Aurora",
    description: "Slow drifting colour behind your content. Only transforms animate; it stands still with reduced motion.",
    demo: (
      <Aurora className="grid h-56 w-full max-w-md place-items-center rounded-[20px]">
        <span className="text-lg font-semibold text-white">Something is coming</span>
      </Aurora>
    ),
    code: `import { Aurora } from "@ashutoshswamy/smoui";

<Aurora className="rounded-3xl p-16" colors={["#7c5cff", "#2bd4a8", "#ff6ab0"]}>
  <h2>Something is coming</h2>
</Aurora>`,
    props: [
      { name: "children", type: "ReactNode", description: "Content over the glow." },
      { name: "colors", type: "string[]", description: "Three or four colours, one per blob." },
      { name: "duration", type: "number", default: "22", description: "Seconds for the slowest drift." },
    ],
  },
  {
    slug: "dialog",
    category: "Overlays",
    name: "Dialog",
    description: "A modal that grows out of its trigger, traps focus and keeps its header and footer in view while long content scrolls. Alert mode guards destructive decisions; the confirm button handles async work and failure itself.",
    demo: <DialogDemo />,
    code: `import { Dialog } from "@ashutoshswamy/smoui";

<Dialog
  alert
  tone="danger"
  trigger="Delete project"
  title="Delete this project?"
  description="This removes 12 files. You can restore it for 30 days."
  confirmLabel="Delete"
  onConfirm={() => api.deleteProject()} // resolve closes, reject stays open with an error
/>`,
    props: [
      { name: "trigger / triggerClassName", type: "ReactNode / string", description: "The opening button. The dialog grows out of it." },
      { name: "title / description / children", type: "ReactNode", description: "Content. Title and description are wired to aria-labelledby and aria-describedby." },
      { name: "onConfirm", type: "() => void | Promise<unknown>", description: "Shows built-in Cancel and Confirm buttons. A promise puts the button in a busy state; resolve closes, reject keeps it open with an error." },
      { name: "confirmLabel / cancelLabel", type: "ReactNode", default: '"Confirm" / "Cancel"', description: "Built-in button labels." },
      { name: "tone", type: '"default" | "danger"', default: '"default"', description: "Danger colours the confirm button red." },
      { name: "alert", type: "boolean", default: "false", description: "Role alertdialog. No close button, a click outside nudges instead of closing, Cancel takes focus." },
      { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Width: 380, 440 or 600px." },
      { name: "footer", type: "ReactNode", description: "Custom footer. Replaces the built-in buttons. Elements with data-close close the dialog." },
      { name: "open / onOpenChange", type: "boolean / (open: boolean) => void", description: "Controlled state (omit trigger to drive it yourself)." },
    ],
  },
  {
    slug: "sheet",
    category: "Overlays",
    name: "Sheet",
    description: "Slides in from the bottom or right on a spring. Drag it away to dismiss; a flick is enough.",
    demo: (
      <div className="flex gap-2">
        <Sheet trigger="Bottom sheet" triggerClassName="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg" title="Share project">Drag the handle down or flick to dismiss. The scrim fades with your finger.</Sheet>
        <Sheet side="right" trigger="Side sheet" triggerClassName="rounded-full bg-bg px-5 py-2.5 text-sm font-medium" title="Filters">Drag right to dismiss.</Sheet>
      </div>
    ),
    code: `import { Sheet } from "@ashutoshswamy/smoui";

<Sheet trigger="Open" title="Share project" side="bottom">Content</Sheet>`,
    props: [
      { name: "side", type: '"bottom" | "right"', default: '"bottom"', description: "Edge it slides from." },
      { name: "trigger / title / children", type: "ReactNode", description: "Opening button and content. data-close elements close it." },
      { name: "open / onOpenChange", type: "boolean / (open: boolean) => void", description: "Controlled state." },
    ],
  },
  {
    slug: "command-palette",
    category: "Overlays",
    name: "CommandPalette",
    description: "Cmd+K palette. Type to filter, arrows move one highlight that stretches between rows, Enter runs.",
    demo: (
      <CommandPalette
        trigger={<span className="flex items-center gap-3"><MagnifyingGlassIcon width={16} height={16} />Search<kbd className="rounded bg-bg px-1.5 text-xs">Ctrl K</kbd></span>}
        triggerClassName="rounded-full bg-bg px-5 py-2.5 text-sm font-medium"
        groups={[
          { heading: "Suggestions", items: [{ id: "new", label: "New document", icon: <DocumentTextIcon width={18} height={18} />, hint: "N" }, { id: "open", label: "Open folder", icon: <FolderIcon width={18} height={18} />, hint: "O" }, { id: "bolt", label: "Run quick action", icon: <BoltIcon width={18} height={18} />, keywords: "fast shortcut" }] },
          { heading: "Account", items: [{ id: "profile", label: "Edit profile", icon: <UserIcon width={18} height={18} /> }, { id: "settings", label: "Open settings", icon: <Cog6ToothIcon width={18} height={18} />, hint: "," }] },
        ]}
      />
    ),
    code: `import { CommandPalette } from "@ashutoshswamy/smoui";

<CommandPalette
  trigger="Search"
  groups={[{ heading: "Suggestions", items: [{ id: "new", label: "New document", hint: "N", onSelect: create }] }]}
/>`,
    props: [
      { name: "groups", type: "{ heading: string; items: { id; label; icon?; hint?; keywords?; onSelect? }[] }[]", description: "Commands, grouped." },
      { name: "trigger / shortcut", type: "ReactNode / boolean", default: "- / true", description: "Opening button and the Cmd/Ctrl+K shortcut." },
      { name: "open / onOpenChange", type: "boolean / (open: boolean) => void", description: "Controlled state." },
    ],
  },
  {
    slug: "carousel",
    category: "Layout",
    name: "Carousel",
    description: "Drag or flick: slides coast then snap to centre on a spring while the neighbours shrink and dim.",
    demo: (
      <div className="w-full max-w-md">
        <Carousel items={[1, 3, 5, 6, 7].map((p, n) => (
          <div key={p} className="relative h-44 overflow-hidden rounded-3xl"><MeshArt palette={p} seed={String(n)} /><span className="absolute bottom-3 left-4 text-sm font-semibold text-black/80">Slide {n + 1}</span></div>
        ))} />
      </div>
    ),
    code: `import { Carousel } from "@ashutoshswamy/smoui";

<Carousel slideWidth={240} items={[<Card key="a" />, <Card key="b" />]} onChange={(i) => setIndex(i)} />`,
    props: [
      { name: "items", type: "ReactNode[]", description: "Slides." },
      { name: "slideWidth / gap", type: "number", default: "240 / 14", description: "Px." },
      { name: "onChange", type: "(index: number) => void", description: "Called on settle. Arrow keys, buttons and dots also navigate." },
    ],
  },
  {
    slug: "timeline",
    category: "Layout",
    name: "Timeline",
    description: "A vertical timeline: the connector draws down on scroll, nodes pop in, the current step pulses.",
    demo: <Timeline current={2} items={[{ title: "Order placed", time: "9:02", description: "We received your order." }, { title: "Packed", time: "11:40", description: "Wrapped and labelled." }, { title: "Out for delivery", time: "Now", description: "Arriving this afternoon." }, { title: "Delivered", description: "Leave it with a neighbour if you are out." }]} />,
    code: `import { Timeline } from "@ashutoshswamy/smoui";

<Timeline current={2} items={[{ title: "Order placed", time: "9:02" }, { title: "Packed" }, { title: "Out for delivery" }]} />`,
    props: [
      { name: "items", type: "{ title: string; time?: string; description?: string; icon?: ReactNode }[]", description: "Steps." },
      { name: "current", type: "number", description: "Index in progress. Earlier steps are filled; defaults to all done." },
    ],
  },
  {
    slug: "bento-grid",
    category: "Layout",
    name: "BentoGrid",
    description: "Mixed-size tiles that rise in as a stagger, lift on hover, with a light that trails the cursor.",
    demo: (
      <div className="w-full max-w-md">
        <BentoGrid row={110} items={[
          { id: "a", title: "Fast by default", description: "Springs, not tweens.", span: { cols: 2 }, palette: 1 },
          { id: "b", title: "Accessible", description: "Reduced motion everywhere.", span: { rows: 2 }, children: <BellIcon width={40} height={40} strokeWidth={1.3} /> },
          { id: "c", title: "Themeable", description: "One set of CSS variables.", children: <SwatchIcon width={32} height={32} strokeWidth={1.3} /> },
          { id: "d", title: "Copy in", description: "One import.", palette: 5 },
        ]} />
      </div>
    ),
    code: `import { BentoGrid } from "@ashutoshswamy/smoui";

<BentoGrid columns={3} items={[{ id: "a", title: "Fast by default", span: { cols: 2 }, palette: 1 }, { id: "b", title: "Accessible", span: { rows: 2 } }]} />`,
    props: [
      { name: "items", type: "{ id; title; description?; span?: { cols?: 1|2|3; rows?: 1|2 }; palette?; children? }[]", description: "Tiles. palette puts a tile on grainy mesh." },
      { name: "columns / row", type: "number", default: "3 / 150", description: "Grid columns and row height in px." },
    ],
  },
  {
    slug: "data-table",
    category: "Data",
    name: "DataTable",
    description: "A data table on one flat surface. Search, sort, page and select; rows glide into their new order, one highlight stretches between rows, a selection bar takes over the toolbar, and rows open to detail. People, status and number columns are built in.",
    demo: <DataTableDemo />,
    code: `import { DataTable } from "@ashutoshswamy/smoui";

<DataTable
  selectable
  searchable
  pageSize={5}
  columns={[
    { key: "name", label: "Member", type: "person", subKey: "email", sortable: true, width: "1.6fr" },
    { key: "status", label: "Status", type: "status", tones: { Active: "good", Paused: "warn" } },
    { key: "seats", label: "Seats", type: "number", sortable: true, width: "80px" },
  ]}
  rows={[{ id: "1", name: "Iris Vale", email: "iris@mail.com", status: "Active", seats: 12, detail: "Opens under the row." }]}
  actions={(ids) => <button onClick={() => remove(ids)}>Remove</button>}
/>`,
    props: [
      { name: "columns", type: "{ key; label; type?; subKey?; tones?; align?; sortable?; width? }[]", description: "type: text, number, person (avatar and name, subKey as a second line) or status (a pill, coloured by tones). width is a CSS grid track." },
      { name: "rows", type: "Record<string, string | number>[]", description: "Rows. A detail string opens under the row." },
      { name: "rowKey", type: "string", default: '"id"', description: "Row id field." },
      { name: "selectable / searchable", type: "boolean", default: "false", description: "Checkboxes with a selection bar, and a search box over every field." },
      { name: "pageSize", type: "number", description: "Rows per page. Omit to show all." },
      { name: "density", type: '"comfortable" | "compact"', default: '"comfortable"', description: "Row height." },
      { name: "maxHeight", type: "number", description: "Cap the height in px; the header stays and rows scroll." },
      { name: "actions", type: "(selected: string[]) => ReactNode", description: "Buttons for the selection bar, given the selected row ids." },
      { name: "emptyText", type: "string", description: "Shown when nothing matches." },
    ],
  },
  {
    slug: "kanban",
    category: "Data",
    name: "Kanban",
    description: "A board whose columns wrap to any width. Cards carry tags, priority, a due date and people. Pick one up and it lifts and tilts, a slot opens where it will land and the rest slide apart. Work-in-progress limits, inline add and keyboard moves are built in.",
    demo: (
      <div className="w-full max-w-4xl">
        <Kanban addable columns={[
          { id: "todo", title: "To do", cards: [
            { id: "k1", title: "Write the migration guide", description: "Cover the renamed props and the new motion tokens.", tags: ["Docs"], priority: "high", due: "Fri", assignees: ["Mira Chen"] },
            { id: "k2", title: "Audit colour contrast", tags: ["A11y"], priority: "medium", due: "Dec 12", assignees: ["Jon Park", "Ada Quill"] },
          ] },
          { id: "doing", title: "In progress", limit: 2, cards: [
            { id: "k3", title: "Tune the springs", description: "Calmer settle on the dialog and the sheet.", tags: ["Motion"], priority: "medium", due: "Today", assignees: ["Cal Rivers"] },
          ] },
          { id: "done", title: "Done", cards: [
            { id: "k4", title: "Ship v0.1", tags: ["Release"], priority: "low", assignees: ["Mira Chen", "Teo Marsh", "Iris Vale"] },
          ] },
        ]} />
      </div>
    ),
    code: `import { Kanban } from "@ashutoshswamy/smoui";

<Kanban
  addable
  columns={[
    { id: "doing", title: "In progress", limit: 3, cards: [
      { id: "k1", title: "Tune the springs", description: "Calmer settle.", tags: ["Motion"], priority: "high", due: "Fri", assignees: ["Cal Rivers"] },
    ] },
    { id: "done", title: "Done", cards: [] },
  ]}
  onChange={(cols) => save(cols)}
/>`,
    props: [
      { name: "columns", type: "{ id; title; limit?; cards: Card[] }[]", description: "Board state (uncontrolled). limit is a work-in-progress cap: the count turns red past it." },
      { name: "card", type: "{ id; title; description?; tags?; priority?; due?; assignees? }", description: "priority is low, medium or high (three signal bars). due is free text. tag and assignee still work for a single value." },
      { name: "onChange", type: "(columns) => void", description: "Called after each move or add with the new board." },
      { name: "addable", type: "boolean", default: "false", description: "An Add card button at the foot of each column." },
    ],
  },
  {
    slug: "activity-feed",
    category: "Data",
    name: "ActivityFeed",
    description: "A feed joined by a thin line. New items slide in at the top while the rest make room; the first load rises in item by item.",
    demo: (
      <FeedDemo />
    ),
    code: `import { ActivityFeed } from "@ashutoshswamy/smoui";

<ActivityFeed items={[
  { id: "1", name: "Mira Chen", action: "released", target: "v0.4.0", time: "2 hours ago", icon: "sparkles" },
]} />`,
    props: [
      { name: "items", type: "{ id; name; action; target?; time; icon?; detail? }[]", description: "Newest first. Add to the front and it slides in." },
    ],
  },
  {
    slug: "filter-list",
    category: "Data",
    name: "FilterList",
    description: "Tag chips with live counts above a list. Pick chips and the list narrows: what stays glides up, what goes fades out.",
    demo: (
      <div className="w-full max-w-md"><FilterList items={[
        { id: "1", title: "Spring presets", meta: "Merged Tuesday", tags: ["Motion", "Core"] },
        { id: "2", title: "Focus ring audit", meta: "In review", tags: ["A11y"] },
        { id: "3", title: "Dark theme tokens", meta: "Open", tags: ["Theming", "Core"] },
        { id: "4", title: "Reduced-motion pass", meta: "Open", tags: ["A11y", "Motion"] },
        { id: "5", title: "Docs search", meta: "Planned", tags: ["Docs"] },
      ]} /></div>
    ),
    code: `import { FilterList } from "@ashutoshswamy/smoui";

<FilterList match="any" items={[{ id: "1", title: "Spring presets", tags: ["Motion", "Core"] }, { id: "2", title: "Focus ring audit", tags: ["A11y"] }]} />`,
    props: [
      { name: "items", type: "{ id; title; meta?; tags: string[] }[]", description: "Chips are built from the tags, with counts." },
      { name: "match", type: '"any" | "all"', default: '"any"', description: "Show items with any chosen tag, or only those with every one." },
    ],
  },
  {
    slug: "uptime-bar",
    category: "Data",
    name: "UptimeBar",
    description: "A status history strip, one bar per day. Bars rise in a wave; point at one and a card names the day and how it went.",
    demo: (
      <div className="w-full max-w-md"><UptimeBar name="API" data={[{ label: "Day 1", value: 100 },{ label: "Day 2", value: 100 },{ label: "Day 3", value: 100 },{ label: "Day 4", value: 99.95 },{ label: "Day 5", value: 100 },{ label: "Day 6", value: 100 },{ label: "Day 7", value: 97.1 },{ label: "Day 8", value: 100 },{ label: "Day 9", value: 100 },{ label: "Day 10", value: 100 },{ label: "Day 11", value: 100 },{ label: "Day 12", value: 99.98 },{ label: "Day 13", value: 100 },{ label: "Day 14", value: 100 },{ label: "Day 15", value: 100 },{ label: "Day 16", value: 100 },{ label: "Day 17", value: 92.4 },{ label: "Day 18", value: 100 },{ label: "Day 19", value: 100 },{ label: "Day 20", value: 100 },{ label: "Day 21", value: 100 },{ label: "Day 22", value: 100 },{ label: "Day 23", value: 99.9 },{ label: "Day 24", value: 100 },{ label: "Day 25", value: 100 },{ label: "Day 26", value: 100 },{ label: "Day 27", value: 100 },{ label: "Day 28", value: 100 },{ label: "Day 29", value: 100 },{ label: "Day 30", value: 100 }]} /></div>
    ),
    code: `import { UptimeBar } from "@ashutoshswamy/smoui";

<UptimeBar name="API" data={[{ label: "Mar 1", value: 100 }, { label: "Mar 2", value: 97.1 }]} />`,
    props: [
      { name: "data", type: "{ label; value }[]", description: "One entry per day; value is uptime percent. 99.9+ is green, 98+ amber, below that red." },
      { name: "name / height", type: "string / number", default: '"Service" / 40', description: "Heading and bar height in px." },
    ],
  },
  {
    slug: "diff-view",
    category: "Data",
    name: "DiffView",
    description: "A line diff. Changed lines slide in from their side, the part that really changed is marked, and a thumb switches between one column and two.",
    demo: (
      <div className="w-full max-w-lg"><DiffView
        before={`const spring = {\n  stiffness: 300,\n  damping: 20,\n};\nexport default spring;`}
        after={`const spring = {\n  stiffness: 280,\n  damping: 22,\n  mass: 1,\n};\nexport default spring;`}
      /></div>
    ),
    code: `import { DiffView } from "@ashutoshswamy/smoui";

<DiffView before={oldText} after={newText} defaultMode="split" />`,
    props: [
      { name: "before / after", type: "string", description: "Two versions; lines are split on newlines." },
      { name: "defaultMode", type: '"unified" | "split"', default: '"unified"', description: "Starting view." },
      { name: "beforeLabel / afterLabel", type: "string", description: "Headings in split mode." },
    ],
  },
  {
    slug: "transfer-list",
    category: "Data",
    name: "TransferList",
    description: "Two lists and arrows between them. Tick items, press an arrow, and they fly across while both close the gap.",
    demo: (
      <div className="w-full max-w-lg"><TransferList defaultChosen={["b"]} items={[
        { id: "a", label: "Read projects" }, { id: "b", label: "Write projects" }, { id: "c", label: "Manage billing" },
        { id: "d", label: "Invite members" }, { id: "e", label: "Delete projects" },
      ]} availableTitle="Permissions" chosenTitle="Granted" /></div>
    ),
    code: `import { TransferList } from "@ashutoshswamy/smoui";

<TransferList items={[{ id: "a", label: "Read" }, { id: "b", label: "Write" }]} defaultChosen={["b"]} onChange={(ids) => setGranted(ids)} />`,
    props: [
      { name: "items", type: "{ id; label }[]", description: "Everything that can move." },
      { name: "defaultChosen / onChange", type: "string[] / (ids) => void", description: "Start in the right list; called after each move." },
      { name: "availableTitle / chosenTitle", type: "string", default: '"Available" / "Chosen"', description: "List headings." },
    ],
  },
  {
    slug: "property-list",
    category: "Data",
    name: "PropertyList",
    description: "Labels and values for a details pane. One highlight follows the pointer; copyable values flip to a check and say Copied.",
    demo: (
      <div className="w-full max-w-sm"><PropertyList items={[
        { label: "Project", value: "Northwind" }, { label: "Region", value: "eu-west-1" },
        { label: "Project ID", value: "prj_8f2c1a90", copy: true, mono: true }, { label: "API key", value: "demo_key_4d7e…c91", copy: true, mono: true },
        { label: "Created", value: "March 4, 2026" },
      ]} /></div>
    ),
    code: `import { PropertyList } from "@ashutoshswamy/smoui";

<PropertyList items={[{ label: "Project ID", value: "prj_8f2c1a90", copy: true, mono: true }, { label: "Region", value: "eu-west-1" }]} />`,
    props: [
      { name: "items", type: "{ label; value; copy?; mono? }[]", description: "`copy` adds a copy button; `mono` sets the value in a code face." },
    ],
  },
  {
    slug: "schedule",
    category: "Data",
    name: "Schedule",
    description: "A day view. Events rise into their slots, overlaps share the width, the open one grows, and a now line with a pulsing dot marks the time.",
    demo: (
      <div className="w-full max-w-sm"><Schedule from={9} to={15} now="11:20" hour={56} events={[
        { id: "e1", title: "Standup", start: "09:30", end: "10:00", where: "Room 2" },
        { id: "e2", title: "Design review", start: "10:30", end: "12:00", where: "Studio" },
        { id: "e3", title: "1:1 with Jon", start: "11:00", end: "11:45", where: "Call" },
        { id: "e4", title: "Lunch", start: "12:30", end: "13:30" },
        { id: "e5", title: "Motion workshop", start: "13:45", end: "15:00", where: "Main hall" },
      ]} /></div>
    ),
    code: `import { Schedule } from "@ashutoshswamy/smoui";

<Schedule from={9} to={17} now="11:20" events={[{ id: "1", title: "Standup", start: "09:30", end: "10:00", where: "Room 2" }]} />`,
    props: [
      { name: "events", type: "{ id; title; start; end; where? }[]", description: "24-hour times like \"09:30\". Overlaps sit side by side." },
      { name: "from / to / hour", type: "number", default: "8 / 18 / 60", description: "Hours shown and pixels per hour." },
      { name: "now", type: "string", description: 'Time for the now line. Omit for real time, "" hides it.' },
    ],
  },
  {
    slug: "swipe-list",
    category: "Data",
    name: "SwipeList",
    description: "A message list you clear by swiping. Right archives, left deletes; the gap closes behind, and an undo pill brings the last one back.",
    demo: (
      <div className="w-full max-w-sm"><SwipeList items={[
        { id: "s1", title: "Mira Chen", subtitle: "Can we ship the dialog on Friday?", time: "9:41" },
        { id: "s2", title: "Jon Park", subtitle: "Reduced motion pass is done", time: "9:12" },
        { id: "s3", title: "Ada Okafor", subtitle: "New springs look great", time: "Yesterday" },
        { id: "s4", title: "Lee Wong", subtitle: "Invoice for March attached", time: "Mon" },
      ]} /></div>
    ),
    code: `import { SwipeList } from "@ashutoshswamy/smoui";

<SwipeList items={[{ id: "1", title: "Mira Chen", subtitle: "Can we ship Friday?", time: "9:41" }]} onAction={(id, action) => sync(id, action)} />`,
    props: [
      { name: "items", type: "{ id; title; subtitle?; time? }[]", description: "Rows. Each gets a mesh avatar from its title." },
      { name: "onAction", type: '(id, "archive" | "delete") => void', description: "Called when a row is cleared. Keys: E archives, Delete removes." },
    ],
  },
  {
    slug: "split-button",
    category: "Buttons",
    name: "SplitButton",
    description: "A main action and a menu of its alternatives, as two halves of one pill. Each half presses on its own.",
    demo: (
      <SplitButton
        items={[
          { id: "now", label: "Publish now", icon: "bolt" },
          { id: "later", label: "Schedule", icon: "clock", shortcut: "S" },
          { id: "draft", label: "Save as draft", icon: "document" },
          { id: "discard", label: "Discard", icon: "xMark", danger: true, separator: true },
        ]}
      >
        Publish
      </SplitButton>
    ),
    code: `import { SplitButton } from "@ashutoshswamy/smoui";

<SplitButton
  onClick={publish}
  onSelect={(id) => run(id)}
  items={[
    { id: "later", label: "Schedule", icon: "clock" },
    { id: "draft", label: "Save as draft", icon: "document" },
  ]}
>
  Publish
</SplitButton>`,
    props: [
      { name: "children", type: 'ReactNode', description: "Label of the main action." },
      { name: "onClick", type: '() => void', description: "The main action." },
      { name: "items", type: 'DropdownItem[]', description: "Menu rows: id, label, icon, shortcut, danger, separator, disabled." },
      { name: "onSelect", type: '(id: string) => void', description: "Called with the id of the chosen menu row." },
    ],
  },
  {
    slug: "follow-button",
    category: "Buttons",
    name: "FollowButton",
    description: "Follow becomes Following and the pill resizes to fit. Point at Following and it offers Unfollow in red.",
    demo: <FollowButton />,
    code: `import { FollowButton } from "@ashutoshswamy/smoui";

<FollowButton onChange={(following) => save(following)} />`,
    props: [
      { name: "following", type: 'boolean', description: "Controlled state. Leave out and it keeps its own." },
      { name: "defaultFollowing", type: 'boolean', description: "Starting state when uncontrolled." },
      { name: "onChange", type: '(following: boolean) => void', description: "Called on every flip." },
    ],
  },
  {
    slug: "add-to-bag",
    category: "Buttons",
    name: "AddToBag",
    description: "One pill that is the add button until pressed, then grows a stepper in place. Step back to zero and it folds up again.",
    demo: <AddToBag />,
    code: `import { AddToBag } from "@ashutoshswamy/smoui";

<AddToBag max={5} onChange={(qty) => setCart(qty)} />`,
    props: [
      { name: "label", type: 'string', description: "Idle label. Default Add to bag." },
      { name: "value", type: 'number', description: "Controlled quantity." },
      { name: "defaultValue", type: 'number', description: "Starting quantity when uncontrolled." },
      { name: "max", type: 'number', description: "Highest quantity. Default 9." },
      { name: "onChange", type: '(quantity: number) => void', description: "Called whenever the quantity changes." },
    ],
  },
  {
    slug: "play-button",
    category: "Buttons",
    name: "PlayButton",
    description: "Play and pause trade places inside a round button. It breathes while playing, and an optional ring tracks progress.",
    demo: <PlayDemo />,
    code: `import { PlayButton } from "@ashutoshswamy/smoui";

<PlayButton playing={playing} onChange={setPlaying} progress={time / duration} />`,
    props: [
      { name: "playing", type: 'boolean', description: "Controlled state." },
      { name: "defaultPlaying", type: 'boolean', description: "Starting state when uncontrolled." },
      { name: "onChange", type: '(playing: boolean) => void', description: "Called on every toggle." },
      { name: "progress", type: 'number', description: "0-1. Adds a ring that fills to this value." },
      { name: "size", type: 'number', description: "Diameter in px. Default 64." },
    ],
  },
  {
    slug: "model-picker",
    category: "AI",
    name: "ModelPicker",
    description: "The model switch beside a prompt box. The name on the button rolls to the new one, and the menu is keyboard-first.",
    demo: (
      <ModelPicker
        models={[
          { id: "fable", name: "Fable 5.2", tag: "Smartest" },
          { id: "opus", name: "Opus 5.5", tag: "Deep" },
          { id: "sonnet", name: "Sonnet 5.5", tag: "Balanced" },
          { id: "haiku", name: "Haiku 5.5", tag: "Fast" },
        ]}
        defaultValue="sonnet"
      />
    ),
    code: `import { ModelPicker } from "@ashutoshswamy/smoui";

<ModelPicker
  models={[{ id: "a", name: "Large", tag: "Smartest" }, { id: "b", name: "Small", tag: "Fast" }]}
  value={model}
  onChange={setModel}
/>`,
    props: [
      { name: "models", type: '{ id; name; tag? }[]', description: "The choices. tag shows on the right of its menu row." },
      { name: "value", type: 'string', description: "Controlled model id." },
      { name: "defaultValue", type: 'string', description: "Starting id when uncontrolled." },
      { name: "onChange", type: '(id: string) => void', description: "Called with the chosen id." },
    ],
  },
  {
    slug: "sources",
    category: "AI",
    name: "Sources",
    description: "N sources as a pill of overlapping covers. Open it and the list unfolds in place, numbered to match the citations.",
    demo: (
      <Sources
        sources={[
          { id: "1", title: "How spring physics shapes interface motion", domain: "motion.example.org", href: "#" },
          { id: "2", title: "Designing for reduced motion", domain: "a11y.example.com", href: "#" },
          { id: "3", title: "Choosing damping and stiffness", domain: "notes.example.dev", href: "#" },
          { id: "4", title: "A field guide to easing", domain: "craft.example.net", href: "#" },
        ]}
      />
    ),
    code: `import { Sources } from "@ashutoshswamy/smoui";

<Sources sources={[{ id: "1", title: "Spring physics", domain: "motion.example.org", href: "https://motion.example.org" }]} />`,
    props: [
      { name: "sources", type: '{ id; title; domain; href? }[]', description: "The list. With an href a row becomes a link." },
      { name: "label", type: 'string', description: "Word after the count. Default sources." },
      { name: "defaultOpen", type: 'boolean', description: "Start expanded." },
    ],
  },
  {
    slug: "voice-wave",
    category: "AI",
    name: "VoiceWave",
    description: "A mic that opens into a live voice meter. Tap to listen, tap to stop. Feed it a real level or let it play the part.",
    demo: <VoiceWave />,
    code: `import { VoiceWave } from "@ashutoshswamy/smoui";

<VoiceWave listening={on} onChange={setOn} level={micLevel} />`,
    props: [
      { name: "listening", type: 'boolean', description: "Controlled state." },
      { name: "defaultListening", type: 'boolean', description: "Starting state when uncontrolled." },
      { name: "onChange", type: '(listening: boolean) => void', description: "Called on every toggle." },
      { name: "level", type: 'number', description: "0-1 live input level. Without it the bars simulate a voice." },
      { name: "bars", type: 'number', description: "Bar count. Default 7." },
    ],
  },
  {
    slug: "feedback-bar",
    category: "AI",
    name: "FeedbackBar",
    description: "Thumbs under an answer. A vote opens a few reasons to tick, and Send closes it with a thank-you.",
    demo: <FeedbackBar />,
    code: `import { FeedbackBar } from "@ashutoshswamy/smoui";

<FeedbackBar onSubmit={({ vote, reasons }) => track(vote, reasons)} />`,
    props: [
      { name: "onSubmit", type: '(feedback: { vote: "up" | "down"; reasons: string[] }) => void', description: "Called when Send is pressed." },
      { name: "reasons", type: '{ up: string[]; down: string[] }', description: "Reason chips offered after each vote." },
    ],
  },
  {
    slug: "dot-field",
    category: "Effects",
    name: "DotField",
    description: "A grid of dots that swells and shrinks away from the pointer, then springs home. One canvas, asleep when nothing moves.",
    demo: (
      <DotField className="h-60 w-full max-w-lg rounded-[28px] bg-bg text-ink">
        <div className="grid h-60 place-items-center text-sm text-mute">Move your pointer across the grid</div>
      </DotField>
    ),
    code: `import { DotField } from "@ashutoshswamy/smoui";

<DotField className="h-64 rounded-3xl" gap={24} radius={120}>
  <h2>Move your pointer</h2>
</DotField>`,
    props: [
      { name: "children", type: 'ReactNode', description: "Content shown above the dots." },
      { name: "gap", type: 'number', description: "Distance between dots. Default 24." },
      { name: "radius", type: 'number', description: "Reach of the push. Default 120." },
      { name: "strength", type: 'number', description: "0-2, how hard dots are shoved. Default 1." },
      { name: "size", type: 'number', description: "Resting dot radius. Default 1.6." },
    ],
  },
  {
    slug: "orbit",
    category: "Effects",
    name: "Orbit",
    description: "Items circling a centre on concentric rings, upright as they go. Point at it and everything slows so you can read it.",
    demo: (
      <Orbit
        itemSize={44}
        center={<span className="grid size-14 place-items-center rounded-full bg-ink text-bg"><BoltIcon width={24} height={24} /></span>}
        rings={[
          { radius: 70, duration: 22, items: ["Ada", "Lin", "Kai"].map((n) => <Avatar key={n} name={n} size={40} />) },
          { radius: 132, duration: 38, reverse: true, items: [BellIcon, FolderIcon, ChartBarIcon, CubeIcon, CameraIcon].map((I, i) => <span key={i} className="grid size-10 place-items-center rounded-full bg-bg text-ink"><I width={20} height={20} /></span>) },
        ]}
      />
    ),
    code: `import { Orbit, Avatar } from "@ashutoshswamy/smoui";

<Orbit
  center={<Logo />}
  rings={[
    { radius: 70, duration: 22, items: [<Avatar name="Ada" />, <Avatar name="Lin" />] },
    { radius: 130, duration: 38, reverse: true, items: icons },
  ]}
/>`,
    props: [
      { name: "rings", type: '{ items; radius; duration?; reverse? }[]', description: "Each ring: its items, radius in px, seconds per turn, direction." },
      { name: "center", type: 'ReactNode', description: "What sits in the middle." },
      { name: "itemSize", type: 'number', description: "Box size of each orbiting item. Default 44." },
    ],
  },
  {
    slug: "sparkles",
    category: "Effects",
    name: "Sparkles",
    description: "Stars blink around whatever you wrap, each on its own clock and each landing somewhere new. None for reduced motion.",
    demo: (
      <Sparkles>
        <span className="font-display text-5xl font-semibold tracking-tighter">Magic</span>
      </Sparkles>
    ),
    code: `import { Sparkles } from "@ashutoshswamy/smoui";

<Sparkles count={8}><h2>Magic</h2></Sparkles>`,
    props: [
      { name: "children", type: 'ReactNode', description: "What the stars gather around." },
      { name: "count", type: 'number', description: "Stars alive at once. Default 7." },
      { name: "color", type: 'string', description: "Star colour. Default the accent." },
    ],
  },
  {
    slug: "voice-recorder",
    category: "AI",
    name: "VoiceRecorder",
    description: "Record, review, send. Recording scrolls a live waveform in from the right; review squeezes the take into the row and a playhead sweeps it.",
    demo: <VoiceRecorder />,
    code: `import { VoiceRecorder } from "@ashutoshswamy/smoui";

<VoiceRecorder level={micLevel} onSend={(seconds) => upload(seconds)} onDiscard={reset} />`,
    props: [
      { name: "level", type: 'number', description: "0-1 live input level. Without it the waveform plays a made-up voice." },
      { name: "bars", type: 'number', description: "Bar count. Default 36." },
      { name: "onStart", type: '() => void', description: "Recording began." },
      { name: "onStop", type: '(seconds: number) => void', description: "Recording stopped; the take is in review." },
      { name: "onSend", type: '(seconds: number) => void', description: "The reviewed take was sent." },
      { name: "onDiscard", type: '() => void', description: "The take was thrown away." },
    ],
  },
  {
    slug: "generation-card",
    category: "AI",
    name: "GenerationCard",
    description: "A prompt, a picture, and a reveal in pixels: coarse blocks sharpen step by step as speckle thins. Stop mid-way, Redo, and flip between earlier results.",
    demo: <GenerationCard defaultPrompt="A lighthouse at dusk" />,
    code: `import { GenerationCard } from "@ashutoshswamy/smoui";

<GenerationCard
  defaultPrompt="A lighthouse at dusk"
  source={(prompt) => "/api/image?q=" + encodeURIComponent(prompt)}
  onDone={(prompt, seed) => save(prompt, seed)}
/>`,
    props: [
      { name: "defaultPrompt", type: "string", description: "Starting text in the prompt field." },
      { name: "placeholder", type: "string", description: "Hint when the field is empty." },
      { name: "duration", type: "number", default: "3.6", description: "Seconds a generation takes." },
      { name: "source", type: "(prompt, seed) => string | Promise<string>", description: "Return a real image URL and the card plays the same reveal over it. Without it a seeded landscape stands in. Cross-origin images need CORS headers." },
      { name: "onGenerate", type: "(prompt, seed) => void", description: "A generation started." },
      { name: "onDone", type: "(prompt, seed) => void", description: "A picture finished." },
    ],
  },
  {
    slug: "live-captions",
    category: "AI",
    name: "LiveCaptions",
    description: "Words light up as they are spoken: said ones settle back, the current one is solid, the rest wait faintly.",
    demo: <LiveCaptions text="Springs make an interface feel alive. Every move starts fast, lands softly, and never overshoots more than it should." />,
    code: `import { LiveCaptions } from "@ashutoshswamy/smoui";

<LiveCaptions text={transcript} wordsPerSecond={3} loop={false} onEnd={done} />`,
    props: [
      { name: "text", type: 'string', description: "The whole transcript." },
      { name: "wordsPerSecond", type: 'number', description: "Reading speed. Default 3." },
      { name: "autoPlay", type: 'boolean', description: "Start immediately. Default true." },
      { name: "loop", type: 'boolean', description: "Start over at the end. Default true." },
      { name: "onEnd", type: '() => void', description: "The last word was reached (when not looping)." },
    ],
  },
  {
    slug: "prompt-enhancer",
    category: "AI",
    name: "PromptEnhancer",
    description: "A prompt box with an Enhance button. It shimmers while working, the rewrite streams in word by word, and Undo restores your draft.",
    demo: <EnhanceDemo />,
    code: `import { PromptEnhancer } from "@ashutoshswamy/smoui";

<PromptEnhancer onEnhance={async (draft) => (await improve(draft)).text} />`,
    props: [
      { name: "onEnhance", type: '(draft: string) => string | Promise<string>', description: "Turns the draft into a better one." },
      { name: "defaultValue", type: 'string', description: "Starting text." },
      { name: "placeholder", type: 'string', description: "Empty-state hint." },
      { name: "onChange", type: '(value: string) => void', description: "Called on every edit, including the streamed rewrite." },
    ],
  },
  {
    slug: "contact-card",
    category: "Cards",
    name: "ContactCard",
    description: "A card that turns over on a spring. The front is who they are; the back is how to reach them, and each line copies on a press.",
    demo: (
      <ContactCard
        name="Mara Okafor"
        role="Product designer"
        details={[
          { label: "Email", value: "mara@example.com", icon: "envelope" },
          { label: "Phone", value: "+1 555 0142", icon: "phone" },
          { label: "Location", value: "Lagos, Nigeria", icon: "mapPin" },
        ]}
      />
    ),
    code: `import { ContactCard } from "@ashutoshswamy/smoui";

<ContactCard name="Mara Okafor" role="Product designer" details={[{ label: "Email", value: "mara@example.com", icon: "envelope" }]} />`,
    props: [
      { name: "name / role", type: 'string', description: "Who they are." },
      { name: "avatar", type: 'string', description: "Photo URL. Without one a mesh avatar is made from the name." },
      { name: "details", type: '{ label; value; icon? }[]', description: "Lines on the back. Each copies its value." },
    ],
  },
  {
    slug: "team-card",
    category: "Cards",
    name: "TeamCard",
    description: "A team in a card. The avatar stack fans open on hover and the member list unfolds in place.",
    demo: (
      <TeamCard
        name="Design systems"
        description="Owns the components, tokens and motion language."
        members={[
          { id: "1", name: "Mara Okafor", role: "Lead" },
          { id: "2", name: "Jonas Weber", role: "Engineer" },
          { id: "3", name: "Priya Nair", role: "Designer" },
          { id: "4", name: "Tomás Rivera", role: "Engineer" },
          { id: "5", name: "Hana Sato", role: "Researcher" },
          { id: "6", name: "Leo Brandt", role: "Writer" },
        ]}
      />
    ),
    code: `import { TeamCard } from "@ashutoshswamy/smoui";

<TeamCard name="Design systems" members={[{ id: "1", name: "Mara Okafor", role: "Lead" }]} onInvite={invite} />`,
    props: [
      { name: "name / description", type: 'string', description: "Team name and a line about it." },
      { name: "members", type: '{ id; name; role?; avatar? }[]', description: "The people." },
      { name: "max", type: 'number', description: "Avatars in the stack before +N. Default 4." },
      { name: "onInvite", type: '() => void', description: "Shows an Invite button when given." },
    ],
  },
  {
    slug: "id-badge",
    category: "Cards",
    name: "IdBadge",
    description: "A badge on a lanyard. It swings as your pointer crosses it and keeps swinging like a pendulum. Press it and it turns over to the code side.",
    demo: <IdBadge name="Mara Okafor" role="Product designer" id="SM-20417" org="smoui" fields={[{ label: "Team", value: "Design" }, { label: "Since", value: "2022" }]} />,
    code: `import { IdBadge } from "@ashutoshswamy/smoui";

<IdBadge name="Mara Okafor" role="Product designer" id="SM-20417" />`,
    props: [
      { name: "name / role", type: 'string', description: "Who it belongs to." },
      { name: "id", type: 'string', description: "Shown at the bottom and encoded into the barcode." },
      { name: "org", type: 'string', description: "Label in the corner of the photo. Default smoui." },
      { name: "avatar", type: 'string', description: "Photo URL. Without one a mesh portrait is made from the name." },
      { name: "fields", type: '{ label; value }[]', description: "Two or three small facts under the name." },
    ],
  },
  {
    slug: "booking-card",
    category: "Cards",
    name: "BookingCard",
    description: "Pick a day, pick a time, book. One pill slides between choices and the button names what you are about to book.",
    demo: (
      <BookingCard
        name="Dr. Lena Park"
        role="30 min intro call"
        days={[
          { label: "Tue 14", slots: ["9:00", "9:30", "10:30", "11:00", "13:30", "15:00"] },
          { label: "Wed 15", slots: ["10:00", "11:30", "14:00", "14:30", "16:00", "16:30"] },
          { label: "Thu 16", slots: ["9:00", "12:00", "13:00", "15:30", "17:00", "17:30"] },
        ]}
      />
    ),
    code: `import { BookingCard } from "@ashutoshswamy/smoui";

<BookingCard name="Dr. Lena Park" role="Intro call" days={[{ label: "Tue 14", slots: ["9:00", "10:30"] }]} onBook={(day, slot) => reserve(day, slot)} />`,
    props: [
      { name: "name / role", type: 'string', description: "Who is being booked." },
      { name: "days", type: '{ label; slots: string[] }[]', description: "Choices. One pill per day, a grid of times for the chosen one." },
      { name: "onBook", type: '(day, slot) => void | Promise', description: "Called on Book. A rejected promise lets you try again." },
    ],
  },
  {
    slug: "goal-stat",
    category: "Cards",
    name: "GoalStat",
    description: "A number chasing a target. The ring fills to the share done while the figure counts up; it turns green and ticks when the goal is met.",
    demo: <GoalStat label="Quarterly revenue" value={68400} goal={90000} prefix="$" note="19 days left" />,
    code: `import { GoalStat } from "@ashutoshswamy/smoui";

<GoalStat label="Quarterly revenue" value={68400} goal={90000} prefix="$" note="19 days left" />`,
    props: [
      { name: "label", type: 'string', description: "What is being measured." },
      { name: "value / goal", type: 'number', description: "Progress and target." },
      { name: "prefix / suffix", type: 'string', description: "Around both numbers." },
      { name: "note", type: 'string', description: "Line under the figures. Replaced by Goal reached once met." },
    ],
  },
  {
    slug: "compare-stat",
    category: "Cards",
    name: "CompareStat",
    description: "This period against the last. Totals and the change on top, paired bars below; point at a pair and the caption names both numbers.",
    demo: (
      <CompareStat
        label="Orders"
        periods={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
        current={[42, 51, 38, 64, 72, 55, 47]}
        previous={[36, 44, 41, 50, 58, 49, 40]}
      />
    ),
    code: `import { CompareStat } from "@ashutoshswamy/smoui";

<CompareStat label="Orders" periods={days} current={thisWeek} previous={lastWeek} />`,
    props: [
      { name: "label", type: 'string', description: "Metric name." },
      { name: "current / previous", type: 'number[]', description: "One value per period, this time and last." },
      { name: "periods", type: 'string[]', description: "Labels under the bars." },
      { name: "currentLabel / previousLabel", type: 'string', description: "Legend text. Default This week and Last week." },
      { name: "prefix / suffix", type: 'string', description: "Around the numbers." },
    ],
  },
  {
    slug: "metric-tabs",
    category: "Cards",
    name: "MetricTabs",
    description: "A row of headline numbers that is also a switch. Pick one and its trend takes over the chart; slide across it to read any point. Arrow keys switch tabs.",
    demo: (
      <MetricTabs
        metrics={[
          { id: "rev", label: "Revenue", value: 48200, prefix: "$", delta: 12.4, labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"], data: [22000, 26000, 24000, 31000, 29000, 36000, 34000, 41000, 39000, 46000, 48200] },
          { id: "users", label: "Active users", value: 8420, delta: 5.1, labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"], data: [6100, 6300, 6700, 6500, 7000, 7600, 7400, 7800, 8200, 8100, 8420] },
          { id: "churn", label: "Churn", value: 2.4, suffix: "%", decimals: 1, delta: -0.6, lowerIsBetter: true, labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"], data: [4.1, 3.9, 3.8, 3.4, 3.5, 3.1, 2.9, 2.8, 2.6, 2.5, 2.4] },
        ]}
      />
    ),
    code: `import { MetricTabs } from "@ashutoshswamy/smoui";

<MetricTabs metrics={[{ id: "rev", label: "Revenue", value: 48200, prefix: "$", delta: 12.4, data: series }]} />`,
    props: [
      { name: "metrics", type: '{ id; label; value; delta?; lowerIsBetter?; data: number[]; labels?; prefix?; suffix?; decimals? }[]', description: "The tabs. data is the trend in the same units as value, oldest first. lowerIsBetter turns a negative delta green." },
      { name: "height", type: 'number', description: "Chart height. Default 120." },
    ],
  },
  {
    slug: "contribution-graph",
    category: "Charts",
    name: "ContributionGraph",
    description: "A calendar of days as squares, darker for busier ones. They pop in column by column; point at one for its date and count.",
    demo: <ContributionGraph data={contributions} end="2026-03-31" weeks={26} />,
    code: `import { ContributionGraph } from "@ashutoshswamy/smoui";

<ContributionGraph data={[{ date: "2026-03-30", value: 6 }]} weeks={26} unit="commits" />`,
    props: [
      { name: "data", type: '{ date: string; value: number }[]', description: "One entry per active day." },
      { name: "weeks", type: 'number', description: "Weeks shown. Default 26." },
      { name: "end", type: 'string', description: "Last day shown. Default the latest in the data." },
      { name: "unit", type: 'string', description: "What a value counts. Default contributions." },
    ],
  },
  {
    slug: "slope-chart",
    category: "Charts",
    name: "SlopeChart",
    description: "Before and after for several things at once. Steep lines are the ones that moved; point at one and the rest step back.",
    demo: (
      <SlopeChart
        fromLabel="2024"
        toLabel="2025"
        prefix="$"
        suffix="k"
        data={[
          { label: "Design", from: 42, to: 58 },
          { label: "Engineering", from: 88, to: 96 },
          { label: "Sales", from: 61, to: 47 },
          { label: "Support", from: 35, to: 39 },
          { label: "Ops", from: 28, to: 51 },
        ]}
      />
    ),
    code: `import { SlopeChart } from "@ashutoshswamy/smoui";

<SlopeChart fromLabel="2024" toLabel="2025" data={[{ label: "Design", from: 42, to: 58 }]} />`,
    props: [
      { name: "data", type: '{ label; from; to }[]', description: "One line each. Rising lines use the accent, falling ones red." },
      { name: "fromLabel / toLabel", type: 'string', description: "Column headings." },
      { name: "height", type: 'number', description: "Default 280." },
      { name: "format / prefix / suffix", type: '', description: "Number formatting." },
    ],
  },
  {
    slug: "bump-chart",
    category: "Charts",
    name: "BumpChart",
    description: "Who was ahead of whom, step by step. Lines swap places the way rankings do; point at one and it comes forward.",
    demo: (
      <BumpChart
        labels={["Q1", "Q2", "Q3", "Q4"]}
        series={[
          { name: "Atlas", ranks: [1, 2, 3, 1] },
          { name: "Boreal", ranks: [2, 1, 1, 2] },
          { name: "Cinder", ranks: [3, 3, 2, 3] },
          { name: "Dune", ranks: [4, 4, 4, 4] },
        ]}
      />
    ),
    code: `import { BumpChart } from "@ashutoshswamy/smoui";

<BumpChart labels={["Q1", "Q2"]} series={[{ name: "Atlas", ranks: [1, 2] }]} />`,
    props: [
      { name: "series", type: '{ name; ranks: number[] }[]', description: "Rank per step, 1 is the top." },
      { name: "labels", type: 'string[]', description: "One label per step." },
      { name: "height", type: 'number', description: "Default 280." },
    ],
  },
  {
    slug: "histogram-chart",
    category: "Charts",
    name: "HistogramChart",
    description: "How a pile of numbers is spread out. Bars grow from the baseline; point at one for its range and count, with a line at the average.",
    demo: <HistogramChart values={latencies} bins={14} suffix=" ms" unit="requests" />,
    code: `import { HistogramChart } from "@ashutoshswamy/smoui";

<HistogramChart values={responseTimes} bins={14} suffix=" ms" unit="requests" />`,
    props: [
      { name: "values", type: 'number[]', description: "Raw values. They are binned for you." },
      { name: "bins", type: 'number', description: "Default 12." },
      { name: "showMean", type: 'boolean', description: "Draw the average line. Default true." },
      { name: "unit", type: 'string', description: "What a count is, for the tooltip." },
      { name: "format / prefix / suffix", type: '', description: "Number formatting." },
    ],
  },
  {
    slug: "color-picker",
    category: "Inputs",
    name: "ColorPicker",
    description: "Saturation field and hue strip with jelly thumbs on springs. Edit the hex, pick a swatch, or use arrow keys.",
    demo: <ColorPicker />,
    code: `import { ColorPicker } from "@ashutoshswamy/smoui";

<ColorPicker defaultValue="#5b6cff" onChange={(hex) => setColor(hex)} />`,
    props: [
      { name: "value / defaultValue", type: "string", default: '"#5b6cff"', description: "Hex color, controlled or initial." },
      { name: "onChange", type: "(hex: string) => void", description: "Called as the color changes." },
      { name: "swatches", type: "string[]", description: "Preset colors. Shift+arrows take bigger steps." },
    ],
  },
  {
    slug: "tabs",
    category: "Layout",
    name: "Tabs",
    description: "The thumb stretches to the tab, the panel slides in from the side you moved toward, and its height springs to fit.",
    demo: (
      <Tabs tabs={[
        { id: "a", label: "Overview", content: "Springs carry weight, so motion feels physical instead of scripted." },
        { id: "b", label: "Details", content: <ul className="list-disc space-y-1 pl-5"><li>Reduced motion respected</li><li>Keyboard friendly</li><li>Themeable with CSS variables</li></ul> },
        { id: "c", label: "Notes", content: "Each tab can hold anything. The container resizes on a spring when the content changes height." },
      ]} />
    ),
    code: `import { Tabs } from "@ashutoshswamy/smoui";

<Tabs tabs={[{ id: "a", label: "Overview", content: "..." }, { id: "b", label: "Details", content: <List /> }]} />`,
    props: [
      { name: "tabs", type: "{ id: string; label: string; content: ReactNode }[]", description: "Tabs and panels." },
      { name: "defaultValue / onChange", type: "string / (id: string) => void", description: "Initial tab and change handler. Arrow keys switch." },
    ],
  },
  {
    slug: "accordion",
    category: "Layout",
    name: "Accordion",
    description: "Stacked disclosures. The plus turns to a cross and the answer unfolds on a spring.",
    demo: <Accordion defaultOpen={["a"]} items={[{ id: "a", title: "What is smoui?", content: "Animated React components built on motion, with springs instead of tweens." }, { id: "b", title: "Does it respect reduced motion?", content: "Yes. Every component degrades to a calm static state." }, { id: "c", title: "Can I theme it?", content: "Set a handful of --smoui-* CSS variables." }]} />,
    code: `import { Accordion } from "@ashutoshswamy/smoui";

<Accordion type="single" items={[{ id: "a", title: "What is smoui?", content: "..." }]} />`,
    props: [
      { name: "items", type: "{ id: string; title: string; content: ReactNode }[]", description: "Disclosures." },
      { name: "type", type: '"single" | "multiple"', default: '"single"', description: "One open at a time, or any number." },
      { name: "defaultOpen", type: "string[]", description: "Ids open at first." },
    ],
  },
  {
    slug: "compare-slider",
    category: "Effects",
    name: "CompareSlider",
    description: "Before/after reveal. Drag the divider; the top layer follows on a spring. It sweeps once to show it moves.",
    demo: (
      <CompareSlider
        before={<div className="relative h-full w-full"><MeshArt palette={3} seed="b" /><span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-white">Before</span></div>}
        after={<div className="relative h-full w-full"><MeshArt palette={1} seed="a" /><span className="absolute right-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-white">After</span></div>}
      />
    ),
    code: `import { CompareSlider } from "@ashutoshswamy/smoui";

<CompareSlider before={<img src="/before.jpg" alt="" />} after={<img src="/after.jpg" alt="" />} />`,
    props: [
      { name: "before / after", type: "ReactNode", description: "The two layers. They should fill their box." },
      { name: "defaultValue", type: "number", default: "50", description: "Starting position, 0-100. Arrow keys move it." },
    ],
  },
  {
    slug: "split-pane",
    category: "Layout",
    name: "SplitPane",
    description: "Two panes with a draggable divider. The grip swells while held, arrow keys nudge, Home and End jump to the limits, and a double click springs back.",
    demo: (
      <SplitPane
        className="h-48 w-full max-w-lg"
        first={<div className="h-full rounded-2xl bg-bg p-4 text-sm"><p className="font-semibold">Editor</p><p className="mt-1 text-mute">Drag the grip, or focus it and use the arrow keys.</p></div>}
        second={<div className="h-full rounded-2xl bg-bg p-4 text-sm"><p className="font-semibold">Preview</p><p className="mt-1 text-mute">Double click the grip to reset.</p></div>}
      />
    ),
    code: `import { SplitPane } from "@ashutoshswamy/smoui";

<SplitPane
  className="h-96"
  defaultSize={0.4}
  min={0.2}
  max={0.8}
  first={<Editor />}
  second={<Preview />}
/>`,
    props: [
      { name: "first / second", type: "ReactNode", description: "The two panes. Each scrolls on its own." },
      { name: "defaultSize", type: "number", default: "0.5", description: "Share the first pane starts with, 0 to 1." },
      { name: "min / max", type: "number", default: "0.2 / 0.8", description: "Limits for the first pane's share." },
      { name: "direction", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Vertical splits need a real height on className." },
      { name: "label", type: "string", default: '"Resize panes"', description: "Accessible name for the divider." },
    ],
  },
  {
    slug: "reorder-list",
    category: "Layout",
    name: "ReorderList",
    description: "A list you reorder by its grip. Neighbours slide aside on a spring, and the keyboard works too: focus the grip, press arrow up or down. Moves are announced.",
    demo: (
      <ReorderList
        items={[
          { id: "1", label: "Write the brief", description: "Due Monday" },
          { id: "2", label: "Block the layout", description: "Static first" },
          { id: "3", label: "Add the motion", description: "Springs, not tweens" },
          { id: "4", label: "Ship it", description: "After reduced motion" },
        ]}
      />
    ),
    code: `import { ReorderList } from "@ashutoshswamy/smoui";

<ReorderList
  items={[{ id: "1", label: "Write the brief", description: "Due Monday" }]}
  onChange={(ids) => save(ids)}
/>`,
    props: [
      { name: "items", type: "{ id: string; label: ReactNode; description?: ReactNode }[]", description: "Starting order." },
      { name: "onChange", type: "(ids: string[]) => void", description: "The new order of ids after each move." },
    ],
  },
  {
    slug: "skeleton",
    category: "Layout",
    name: "Skeleton",
    description: "Placeholder shaped like the content it stands in for. A soft highlight sweeps across; with reduced motion it is a still block.",
    demo: (
      <div className="flex w-72 gap-3" aria-busy="true">
        <Skeleton variant="circle" height={48} />
        <div className="grid flex-1 gap-3">
          <Skeleton variant="text" lines={1} height={14} width="55%" />
          <Skeleton variant="text" lines={3} />
          <Skeleton height={96} radius={16} />
        </div>
      </div>
    ),
    code: `import { Skeleton } from "@ashutoshswamy/smoui";

<div aria-busy="true">
  <Skeleton variant="circle" height={48} />
  <Skeleton variant="text" lines={3} />
  <Skeleton height={96} radius={16} />
</div>`,
    props: [
      { name: "variant", type: '"text" | "circle" | "rect"', default: '"rect"', description: "Text draws lines (the last shorter), circle is round, rect is a block." },
      { name: "width / height", type: "number | string", description: "Size. Text height is per line." },
      { name: "lines", type: "number", default: "3", description: "Lines for text." },
      { name: "radius", type: "number", default: "12", description: "Corner radius for rect." },
    ],
  },
  {
    slug: "leaderboard",
    category: "Data",
    name: "Leaderboard",
    description: "Ranked bars. Rows are sorted by value, so when values change they slide into their new rank, bars regrow and numbers count.",
    demo: <LeaderboardDemo />,
    code: `import { Leaderboard } from "@ashutoshswamy/smoui";

<Leaderboard
  rows={[{ id: "a", label: "Iris Vale", value: 482 }, { id: "b", label: "Teo Marsh", value: 431 }]}
  suffix=" pts"
  limit={5}
/>`,
    props: [
      { name: "rows", type: "{ id: string; label: string; value: number; avatar?: string }[]", description: "Any order; they are ranked by value." },
      { name: "limit", type: "number", description: "Show only the top rows." },
      { name: "suffix", type: "string", description: "Appended to each number." },
    ],
  },
  {
    slug: "calendar",
    category: "Data",
    name: "Calendar",
    description: "Month grid date picker. The month slides the way you travel, the selection glides between days and across months, and arrows, Home, End and Page keys all work.",
    demo: <Calendar />,
    code: `import { Calendar } from "@ashutoshswamy/smoui";

<Calendar value={date} onChange={setDate} min={new Date()} weekStart={1} />`,
    props: [
      { name: "value / defaultValue", type: "Date | null", description: "Controlled or initial selection." },
      { name: "range", type: "{ from: Date; to?: Date | null }", description: "Optional range highlight for date-range fields." },
      { name: "onChange", type: "(date: Date) => void", description: "Called when a day is picked." },
      { name: "min / max", type: "Date", description: "Earliest and latest selectable day." },
      { name: "weekStart", type: "0 | 1", default: "0", description: "0 starts the week on Sunday, 1 on Monday." },
      { name: "locale", type: "string", default: '"en-US"', description: "Month, weekday and date names." },
    ],
  },
  {
    slug: "knob",
    category: "Inputs",
    name: "Knob",
    description: "Rotary dial. The needle follows your drag on a weighted spring, each step clicks, and the gap at the bottom is a hard stop rather than a wrap. Fully keyboard driven.",
    demo: <Knob label="Volume" defaultValue={62} />,
    code: `import { Knob } from "@ashutoshswamy/smoui";

<Knob label="Volume" defaultValue={62} min={0} max={100} step={1} onChange={setVolume} />`,
    props: [
      { name: "label", type: "string", description: "Accessible name and caption." },
      { name: "value / defaultValue", type: "number", default: "40", description: "Controlled or initial value." },
      { name: "min / max / step", type: "number", default: "0 / 100 / 1", description: "Range and snap increment." },
      { name: "format", type: "(value: number) => string", description: "Text for the centre readout." },
      { name: "size", type: "number", default: "140", description: "Diameter in px." },
      { name: "onChange", type: "(value: number) => void", description: "Called on each step." },
    ],
  },
  {
    slug: "pull-cord",
    category: "Inputs",
    name: "PullCord",
    description: "A lamp pull cord. Drag the handle down and let go: the cord stretches, the handle snaps back with a small overshoot, and the bulb flips.",
    demo: <PullCord label="Lamp" />,
    code: `import { PullCord } from "@ashutoshswamy/smoui";

<PullCord label="Lamp" onChange={setOn} />`,
    props: [
      { name: "label", type: "string", description: "Accessible name." },
      { name: "checked / defaultChecked", type: "boolean", default: "false", description: "Controlled or initial state." },
      { name: "onChange", type: "(checked: boolean) => void", description: "Called when the cord is pulled far enough." },
    ],
  },
  {
    slug: "pattern-lock",
    category: "Inputs",
    name: "PatternLock",
    description: "Connect-the-dots lock. The line follows your finger, dots wake as you reach them, a skipped middle dot is joined for you, and a wrong answer shakes and clears. Keyboard works too.",
    demo: <PatternLockDemo />,
    code: `import { PatternLock } from "@ashutoshswamy/smoui";

<PatternLock
  minLength={4}
  onComplete={(dots) => dots.join() === "0,3,6,7,8"} // false rejects
/>`,
    props: [
      { name: "onComplete", type: "(pattern: number[]) => boolean | void | Promise<boolean | void>", description: "Dots in connected order, 0 to 8 row by row. Return false to reject." },
      { name: "minLength", type: "number", default: "4", description: "Fewest dots that count." },
      { name: "label", type: "string", default: '"Pattern lock"', description: "Accessible name." },
    ],
  },
  {
    slug: "scratch-reveal",
    category: "Effects",
    name: "ScratchReveal",
    description: "Scratch-off foil. Rub it away with a pointer or finger; once enough is gone the rest dissolves. Enter or Space reveals it without scratching, and what is underneath is in the page the whole time.",
    demo: (
      <ScratchReveal className="grid h-40 w-72 place-items-center rounded-[20px] bg-bg text-center">
        <span><span className="block text-2xl font-semibold tracking-tight">20% off</span><span className="block text-sm text-mute">Your next order</span></span>
      </ScratchReveal>
    ),
    code: `import { ScratchReveal } from "@ashutoshswamy/smoui";

<ScratchReveal className="h-40 w-72 rounded-3xl bg-neutral-100" onReveal={claim}>
  <p>20% off your next order</p>
</ScratchReveal>`,
    props: [
      { name: "children", type: "ReactNode", description: "What is underneath." },
      { name: "label", type: "string", default: '"Scratch to reveal"', description: "Text on the foil, and its accessible name." },
      { name: "colors", type: "[string, string]", description: "Two colours for the foil." },
      { name: "threshold", type: "number", default: "0.55", description: "Share scratched away before the rest clears." },
      { name: "brush", type: "number", default: "36", description: "Brush width in px." },
      { name: "onReveal", type: "() => void", description: "Called once it opens." },
    ],
  },
  {
    slug: "signature-pad",
    category: "Inputs",
    name: "SignaturePad",
    description: "Sign with a pointer, finger or stylus. The pen tip trails on a spring so strokes have the swing of ink, and line width follows speed like a nib. Undo and redo walk through strokes, the signature scales if the pad is resized, and a ref exports SVG or PNG.",
    demo: <SignaturePadDemo />,
    code: `import { SignaturePad } from "@ashutoshswamy/smoui";

const pad = useRef<SignaturePadHandle>(null);

<SignaturePad ref={pad} onChange={(svg) => setSignature(svg)} /> // svg is null when empty
// pad.current?.toPng() for a transparent PNG data URL`,
    props: [
      { name: "onChange", type: "(svg: string | null) => void", description: "After each stroke, undo or clear: the signature as standalone SVG, or null when empty." },
      { name: "label", type: "string", default: '"Signature"', description: "Accessible name of the drawing area." },
      { name: "height", type: "number", default: "200", description: "Height of the drawing area in px." },
      { name: "ink", type: "string | { light: string; dark: string }", description: "Ink colour, or one per surface. The light one is used in exports." },
      { name: "ref", type: "SignaturePadHandle", description: "undo(), redo(), clear(), toSvg() and toPng() for forms." },
    ],
  },
  {
    slug: "sign-in-card",
    category: "Auth",
    name: "SignInCard",
    description: "A complete sign-in card. Real form semantics (Enter submits, autofill works), inline field errors, and a submit button that morphs through signing in, signed in and try again. A rejected sign-in shakes the card and shows your error.",
    demo: <SignInDemo />,
    code: `import { SignInCard } from "@ashutoshswamy/smoui";

<SignInCard
  onSubmit={async ({ email, password, remember }) => {
    await api.signIn(email, password, remember); // throw new Error("...") to show a message
  }}
  providers={<PasskeyButton onAuthenticate={passkey} />}
  footer={<a href="/signup">Create an account</a>}
/>`,
    props: [
      { name: "onSubmit", type: "(values: { email; password; remember }) => void | Promise<unknown>", description: "Your sign-in call. Resolve to succeed. Reject with an Error and its message appears on the card." },
      { name: "title / description", type: "ReactNode", description: "Heading and line under it." },
      { name: "providers", type: "ReactNode", description: "Other ways in (single sign-on, passkey), shown above the form." },
      { name: "footer", type: "ReactNode", description: "Below the button: create an account and the like." },
      { name: "forgotHref / submitLabel", type: "string / ReactNode", default: '"#" / "Sign in"', description: "Forgot-password link and button label." },
    ],
  },
  {
    slug: "verify-code",
    category: "Auth",
    name: "VerifyCode",
    description: "One-time code check. The cells lock while it is checked, a wrong code shakes and clears for another go, a right one turns into a drawn tick. Resend sits on a visible countdown.",
    demo: <VerifyDemo />,
    code: `import { VerifyCode } from "@ashutoshswamy/smoui";

<VerifyCode
  sentTo="m***@mail.com"
  onVerify={(code) => api.verify(code)} // return false or throw to reject
  onResend={() => api.resend()}
/>`,
    props: [
      { name: "onVerify", type: "(code: string) => boolean | void | Promise<boolean | void>", description: "Check the code. Return false or throw to reject." },
      { name: "onResend", type: "() => void | Promise<unknown>", description: "Called when a new code is requested." },
      { name: "length", type: "number", default: "6", description: "Digits." },
      { name: "sentTo", type: "string", description: "Where the code went, for the caption." },
      { name: "resendSeconds", type: "number", default: "30", description: "Seconds before Resend unlocks." },
    ],
  },
  {
    slug: "passkey-button",
    category: "Auth",
    name: "PasskeyButton",
    description: "Continue with passkey. While the device prompt is open, rings ripple out of the badge; a recognised passkey becomes a drawn tick, a refusal a cross. The label follows each state.",
    demo: <PasskeyDemo />,
    code: `import { PasskeyButton } from "@ashutoshswamy/smoui";

<PasskeyButton onAuthenticate={() => signInWithPasskey()} />`,
    props: [
      { name: "onAuthenticate", type: "() => void | Promise<unknown>", description: "Run the device prompt. Resolve to succeed, reject if cancelled or not recognised." },
      { name: "children", type: "string", default: '"Continue with passkey"', description: "Idle label." },
    ],
  },
  {
    slug: "password-checklist",
    category: "Auth",
    name: "PasswordChecklist",
    description: "Requirements that tick themselves off as the password meets them. Each circle fills and draws its check, and the heading counts how many are left.",
    demo: <ChecklistDemo />,
    code: `import { PasswordChecklist } from "@ashutoshswamy/smoui";

<PasswordChecklist value="hunter2" minLength={10} />`,
    props: [
      { name: "value", type: "string", description: "The password being typed." },
      { name: "minLength", type: "number", default: "8", description: "Fewest characters." },
    ],
  },
  {
    slug: "user-menu",
    category: "Auth",
    name: "UserMenu",
    description: "Signed-in account menu. The avatar opens a card that grows from its corner; arrows, Home and End move through items, and Escape or a click outside closes it and returns focus to the avatar.",
    demo: <UserMenuDemo />,
    code: `import { UserMenu } from "@ashutoshswamy/smoui";

<UserMenu
  name="Mara Okonkwo"
  email="mara@smoui.dev"
  items={[{ id: "profile", label: "Your profile", href: "/me" }, { id: "settings", label: "Settings", hint: "," }]}
  onSignOut={() => signOut()}
/>`,
    props: [
      { name: "name / email / avatar", type: "string", description: "Account details. Without avatar, one is generated from the name." },
      { name: "items", type: "{ id: string; label: string; hint?: string; href?: string; onSelect?: () => void }[]", description: "Menu rows." },
      { name: "onSignOut", type: "() => void", description: "Adds a red Sign out at the bottom." },
      { name: "align", type: '"end" | "start"', default: '"end"', description: "Which edge the card lines up with." },
    ],
  },
  {
    slug: "sign-up-card",
    category: "Auth",
    name: "SignUpCard",
    description: "A complete sign-up card. Name, email and a password with a live strength meter, a required terms checkbox, inline errors, and a button that morphs through creating, done and try again. A rejected sign-up shakes the card.",
    demo: <SignUpDemo />,
    code: `import { SignUpCard } from "@ashutoshswamy/smoui";

<SignUpCard
  onSubmit={async ({ name, email, password }) => {
    await api.signUp(name, email, password); // throw new Error("...") to show a message
  }}
  terms={<>I agree to the <a href="/terms">terms</a></>}
  footer={<a href="/signin">Have an account? Sign in</a>}
/>`,
    props: [
      { name: "onSubmit", type: "(values: { name; email; password }) => void | Promise<unknown>", description: "Your sign-up call. Resolve to succeed. Reject with an Error and its message appears on the card." },
      { name: "title / description", type: "ReactNode", description: "Heading and line under it." },
      { name: "providers / footer", type: "ReactNode", description: "Other ways in above the form, and a line below the button." },
      { name: "terms", type: "ReactNode", default: '"I agree to the terms"', description: "Label for the required checkbox. Pass links here." },
      { name: "minLength / submitLabel", type: "number / ReactNode", default: '8 / "Create account"', description: "Shortest password and button label." },
    ],
  },
  {
    slug: "magic-link-form",
    category: "Auth",
    name: "MagicLinkForm",
    description: "Passwordless sign-in. Enter an email and the form hands over to a check-your-inbox card with a drawn tick, a resend countdown and a way back to fix a typo.",
    demo: <MagicLinkDemo />,
    code: `import { MagicLinkForm } from "@ashutoshswamy/smoui";

<MagicLinkForm onSend={(email) => api.sendMagicLink(email)} resendSeconds={30} />`,
    props: [
      { name: "onSend", type: "(email: string) => void | Promise<unknown>", description: "Send the link. Resolve to succeed. Reject with an Error and its message shows under the field." },
      { name: "title / description", type: "string", description: "Heading and line under it." },
      { name: "resendSeconds", type: "number", default: "30", description: "Seconds before Resend unlocks." },
    ],
  },
  {
    slug: "session-list",
    category: "Auth",
    name: "SessionList",
    description: "Where you are signed in. Each device signs out on its own row: it dims while it runs, then leaves and the rows below slide up. A failure keeps the row and offers a retry.",
    demo: <SessionsDemo />,
    code: `import { SessionList } from "@ashutoshswamy/smoui";

<SessionList
  sessions={[
    { id: "mac", device: "MacBook Pro", detail: "Lisbon, active now", current: true },
    { id: "phone", device: "iPhone 15", detail: "Lisbon, 2 hours ago" },
  ]}
  onRevoke={(id) => api.revokeSession(id)}
  onRevokeOthers={() => api.revokeOthers()}
/>`,
    props: [
      { name: "sessions", type: "{ id: string; device: string; detail?: string; current?: boolean }[]", description: "Signed-in devices. The current one cannot be signed out from here." },
      { name: "onRevoke", type: "(id: string) => void | Promise<unknown>", description: "Sign one device out. Resolve to remove its row, reject to keep it with a retry." },
      { name: "onRevokeOthers", type: "() => void | Promise<unknown>", description: "Adds Sign out of all other devices." },
    ],
  },
  {
    slug: "account-switcher",
    category: "Auth",
    name: "AccountSwitcher",
    description: "Pick which signed-in account to use. One highlight stretches to the chosen row, arrow keys move the choice, and the radio semantics are real.",
    demo: <AccountsDemo />,
    code: `import { AccountSwitcher } from "@ashutoshswamy/smoui";

<AccountSwitcher
  accounts={[
    { id: "a", name: "Mara Okonkwo", email: "mara@smoui.dev" },
    { id: "b", name: "Studio Okonkwo", email: "hello@okonkwo.studio" },
  ]}
  onSwitch={(id) => switchTo(id)}
  onAdd={() => addAccount()}
/>`,
    props: [
      { name: "accounts", type: "{ id: string; name: string; email: string; avatar?: string }[]", description: "Signed-in accounts." },
      { name: "value / defaultValue", type: "string", description: "Controlled or initial account id." },
      { name: "onSwitch", type: "(id: string) => void", description: "Called when another account is chosen." },
      { name: "onAdd", type: "() => void", description: "Adds an Add another account row." },
    ],
  },
  {
    slug: "card-form",
    category: "Finance",
    name: "CardForm",
    description: "A payment card that fills in as you type. Digits group themselves, the brand is read from the first numbers, the number is checked with Luhn, and the card turns over when you reach the CVC.",
    demo: <CardDemo />,
    code: `import { CardForm } from "@ashutoshswamy/smoui";

<CardForm cta="Pay $190.00" onSubmit={(card) => charge(card)} />`,
    props: [
      { name: "onSubmit", type: "(values) => void | Promise", description: "Called with the digits once the card is valid. Return a promise to show the loading state." },
      { name: "cta", type: "string", default: "\"Pay now\"", description: "Button label." },
    ],
  },
  {
    slug: "amount-input",
    category: "Finance",
    name: "AmountInput",
    description: "A big amount field. Digits group as you type, the figure shakes and turns red past your balance, and chips add to it or fill the max.",
    demo: <AmountDemo />,
    code: `import { AmountInput } from "@ashutoshswamy/smoui";

<AmountInput label="Amount to send" max={2480} quick={[10, 50, 100]} onChange={setAmount} />`,
    props: [
      { name: "label", type: "string", description: "Accessible name." },
      { name: "max", type: "number", description: "Spendable limit. Past it the figure shakes and reddens; typing is never blocked." },
      { name: "currency", type: "string", default: "\"USD\"", description: "ISO currency code." },
      { name: "quick", type: "number[]", default: "[10, 50, 100]", description: "Chips that add to the amount." },
      { name: "value / defaultValue / onChange", type: "number", description: "Controlled or uncontrolled value in whole units." },
    ],
  },
  {
    slug: "stock-ticker",
    category: "Finance",
    name: "StockTicker",
    description: "A watchlist. When a price changes its row washes green or red and fades, the trend line extends and the change pill turns with its sign.",
    demo: <TickerDemo />,
    code: `import { StockTicker } from "@ashutoshswamy/smoui";

<StockTicker items={[{ symbol: "AAPL", name: "Apple Inc.", price: 227.52, open: 226.1 }]} />`,
    props: [
      { name: "items", type: "{ symbol; name; price; open; history? }[]", description: "Quotes. Change `price` as new ticks arrive; the change is measured from `open`." },
      { name: "currency", type: "string", default: "\"USD\"", description: "ISO currency code." },
    ],
  },
  {
    slug: "transaction-list",
    category: "Finance",
    name: "TransactionList",
    description: "A ledger grouped by day with each day's net on the heading. Money in is green, pending rows are softened, and a row opens on a spring for its details.",
    demo: <TransactionsDemo />,
    code: `import { TransactionList } from "@ashutoshswamy/smoui";

<TransactionList items={[{ id: "1", merchant: "Northwind Roasters", category: "Coffee", amount: -4.8, group: "Today" }]} />`,
    props: [
      { name: "items", type: "{ id; merchant; category; amount; group; time?; note?; pending? }[]", description: "Rows. Negative amounts are money out. Groups appear in the order they first occur." },
      { name: "currency", type: "string", default: "\"USD\"", description: "ISO currency code." },
    ],
  },
  {
    slug: "balance-chart",
    category: "Finance",
    name: "BalanceChart",
    description: "Balance over time. Switch the range and the line morphs; drag across it and the figure follows with the change since the start.",
    demo: <BalanceDemo />,
    code: `import { BalanceChart } from "@ashutoshswamy/smoui";

<BalanceChart title="Total balance" periods={[{ label: "1W", data: week }, { label: "1M", data: month }]} />`,
    props: [
      { name: "periods", type: "{ label; data: number[] }[]", description: "One series per range. Any lengths; they are resampled so the line can morph." },
      { name: "title", type: "string", default: "\"Balance\"", description: "Label above the figure." },
      { name: "currency", type: "string", default: "\"USD\"", description: "ISO currency code." },
      { name: "height", type: "number", default: "170", description: "Chart height in px." },
    ],
  },
  {
    slug: "currency-swap",
    category: "Finance",
    name: "CurrencySwap",
    description: "A two-way converter. Type an amount and the result eases to its value; the swap button turns the pair around.",
    demo: <ConverterDemo />,
    code: `import { CurrencySwap } from "@ashutoshswamy/smoui";

<CurrencySwap rates={{ USD: 1, EUR: 0.92, JPY: 151.2 }} defaultFrom="USD" defaultTo="EUR" />`,
    props: [
      { name: "rates", type: "Record<string, number>", description: "Units of each currency per one unit of a common base. Only the ratios matter." },
      { name: "defaultFrom / defaultTo", type: "string", description: "Starting pair." },
      { name: "defaultAmount", type: "number", default: "100", description: "Starting amount." },
    ],
  },
  {
    slug: "loan-calculator",
    category: "Finance",
    name: "LoanCalculator",
    description: "Monthly payment from amount, term and rate. Drag a slider and the payment rolls while the bar re-splits into principal and interest.",
    demo: <LoanDemo />,
    code: `import { LoanCalculator } from "@ashutoshswamy/smoui";

<LoanCalculator defaultAmount={250000} defaultYears={25} defaultRate={5.5} />`,
    props: [
      { name: "defaultAmount / maxAmount", type: "number", default: "250000 / 1000000", description: "Loan size." },
      { name: "defaultYears", type: "number", default: "25", description: "Term in years." },
      { name: "defaultRate", type: "number", default: "5.5", description: "Annual rate in percent." },
      { name: "currency", type: "string", default: "\"USD\"", description: "ISO currency code." },
    ],
  },
  {
    slug: "candlestick-chart",
    category: "Finance",
    name: "CandlestickChart",
    description: "Candles that grow from their middle when scrolled into view. Point at one: the rest dim and a readout gives open, high, low and close.",
    demo: <CandlesDemo />,
    code: `import { CandlestickChart } from "@ashutoshswamy/smoui";

<CandlestickChart data={[{ label: "Mon", open: 120, high: 126, low: 118, close: 124 }]} />`,
    props: [
      { name: "data", type: "{ label; open; high; low; close }[]", description: "One candle per entry." },
      { name: "currency", type: "string", default: "\"USD\"", description: "ISO currency code." },
      { name: "height", type: "number", default: "240", description: "Chart height in px." },
    ],
  },
  {
    slug: "context-menu",
    category: "Overlays",
    name: "ContextMenu",
    description: "Right-click, long-press or press the Menu key for a menu that opens out of the exact point you pressed. It flips to stay on screen and moves with the arrow keys.",
    demo: <ContextMenuDemo />,
    code: `import { ContextMenu } from "@ashutoshswamy/smoui";

<ContextMenu
  items={[
    { label: "Open", hint: "Enter", onSelect: () => open() },
    { label: "Rename", hint: "F2", onSelect: () => rename() },
    { label: "Delete", danger: true, separated: true, onSelect: () => remove() },
  ]}
>
  <div className="p-10">Right-click me</div>
</ContextMenu>`,
    props: [
      { name: "items", type: 'ContextMenuItem[]', description: "label, hint, onSelect, danger, disabled and separated (a divider above)." },
      { name: "children", type: 'ReactNode', description: "The area that listens for the right-click. It is focusable, so the keyboard Menu key works." },
    ],
  },
  {
    slug: "confirm-popover",
    category: "Overlays",
    name: "ConfirmPopover",
    description: "A small are-you-sure that opens beside its button instead of taking over the page. A failed action stays open and says so.",
    demo: <ConfirmPopoverDemo />,
    code: `import { ConfirmPopover } from "@ashutoshswamy/smoui";

<ConfirmPopover
  title="Delete this project?"
  description="Its files and history go with it."
  tone="danger"
  confirmLabel="Delete"
  onConfirm={() => api.deleteProject()}
>
  Delete project
</ConfirmPopover>`,
    props: [
      { name: "children", type: 'ReactNode', description: "The button label." },
      { name: "title / description", type: 'string', description: "What is being confirmed." },
      { name: "onConfirm", type: '() => void | Promise<unknown>', description: "A promise shows a busy state. Resolve closes; reject keeps it open with an error and Retry." },
      { name: "tone", type: '"default" | "danger"', description: "Danger paints the confirm button red." },
      { name: "confirmLabel", type: 'string', description: "Default Confirm." },
    ],
  },
  {
    slug: "credit-card",
    category: "Finance",
    name: "CreditCard",
    description: "A card that tilts toward the pointer and flips to its back. The number is masked down to the last four digits.",
    demo: <CreditCardDemo />,
    code: `import { CreditCard } from "@ashutoshswamy/smoui";

<CreditCard number="4242 4242 4242 8431" name="Ada Lovelace" expiry="09/29" cvc="418" />`,
    props: [
      { name: "number", type: 'string', description: "Only the last four digits show unless reveal is set." },
      { name: "name / expiry", type: 'string', description: "Cardholder and MM/YY." },
      { name: "cvc", type: 'string', description: "Shown on the back." },
      { name: "reveal", type: 'boolean', description: "Show the whole number. Default false." },
    ],
  },
  {
    slug: "savings-goal",
    category: "Finance",
    name: "SavingsGoal",
    description: "A goal ring that fills as you add to it. The saved amount rolls, and reaching the target turns the ring green.",
    demo: <SavingsDemo />,
    code: `import { SavingsGoal } from "@ashutoshswamy/smoui";

<SavingsGoal name="Lisbon trip" target={1500} defaultSaved={920} steps={[10, 50, 100]} />`,
    props: [
      { name: "name / target", type: 'string / number', description: "The goal." },
      { name: "saved / defaultSaved", type: 'number', description: "Controlled or starting amount." },
      { name: "onChange", type: '(saved: number) => void', description: "Fires on every add or reset." },
      { name: "steps", type: 'number[]', description: "Quick-add amounts. Default 10, 50, 100." },
      { name: "currency", type: 'string', description: "ISO code. Default USD." },
    ],
  },
  {
    slug: "tip-splitter",
    category: "Finance",
    name: "TipSplitter",
    description: "Split a bill: type the total, pick a tip, set the headcount. Each share rolls to its new figure, rounded up so the table is never short.",
    demo: <TipDemo />,
    code: `import { TipSplitter } from "@ashutoshswamy/smoui";

<TipSplitter defaultBill={86.4} defaultTip={15} defaultPeople={3} />`,
    props: [
      { name: "defaultBill", type: 'number', description: "Starting total." },
      { name: "defaultTip", type: 'number', description: "Starting tip in percent." },
      { name: "defaultPeople", type: 'number', description: "Starting headcount." },
      { name: "tips", type: 'number[]', description: "Tip choices. Default 10, 15, 20, 25." },
      { name: "currency", type: 'string', description: "ISO code. Default USD." },
    ],
  },
  {
    slug: "recovery-codes",
    category: "Auth",
    name: "RecoveryCodes",
    description: "One-time backup codes, blurred until revealed. Copy or download them in one press; Continue unlocks only after the person confirms they stored them.",
    demo: <RecoveryDemo />,
    code: `import { RecoveryCodes } from "@ashutoshswamy/smoui";

<RecoveryCodes codes={["7k2f-9qxa", "m3vd-81lp", "c9tz-4hre", "w5ns-d20b"]} onConfirm={() => api.enableTwoFactor()} />`,
    props: [
      { name: "codes", type: 'string[]', description: "The codes to show." },
      { name: "onConfirm", type: '() => void | Promise<unknown>', description: "Runs on Continue. A promise shows a busy state." },
      { name: "filename", type: 'string', description: "Name of the downloaded file. Default recovery-codes.txt." },
    ],
  },
  {
    slug: "api-key-field",
    category: "Auth",
    name: "ApiKeyField",
    description: "A secret kept out of sight. The prefix and last four characters stay readable; Reveal decodes the rest left to right and a bar counts down to when it masks itself again.",
    demo: <ApiKeyDemo />,
    code: `import { ApiKeyField } from "@ashutoshswamy/smoui";

<ApiKeyField value="demo_key_9f3kq2m7xv4ctb8wz1h6ypdn" meta="Created 12 Mar" onRegenerate={() => api.rotateKey()} />`,
    props: [
      { name: "value", type: 'string', description: "The secret." },
      { name: "label", type: 'string', description: "Default Secret key." },
      { name: "onRegenerate", type: '() => Promise<string> | string', description: "Returns the new key, which is revealed once. Leave out to hide the button." },
      { name: "meta", type: 'string', description: "A line under the field." },
      { name: "autoHideSeconds", type: 'number', default: "10", description: "Seconds a revealed key stays visible. 0 keeps it." },
    ],
  },
  {
    slug: "vinyl-player",
    category: "Media",
    name: "VinylPlayer",
    description: "A record you can touch. It spins with inertia, stops dead under your finger, and turning it scrubs the song. The tonearm drops on play, creeps toward the label as the song goes, and lifts on pause.",
    demo: <VinylDemo />,
    code: `import { VinylPlayer } from "@ashutoshswamy/smoui";

<VinylPlayer title="Low Tide" artist="Pale Harbor" duration={192} onPlayingChange={(p) => console.log(p)} />`,
    props: [
      { name: "title / artist", type: "string", description: "What is playing." },
      { name: "duration", type: "number", description: "Length in seconds." },
      { name: "autoPlay", type: "boolean", description: "Start spinning on mount. Default false." },
      { name: "onPlayingChange", type: "(playing: boolean) => void", description: "Fires on play, pause and reaching the end." },
    ],
  },
  {
    slug: "mini-player",
    category: "Media",
    name: "MiniPlayer",
    description: "A compact player pill. The play button wears a progress ring, the title slides the way you skip, and the bars on the art settle when the music stops.",
    demo: <MiniPlayerDemo />,
    code: `import { MiniPlayer } from "@ashutoshswamy/smoui";

<MiniPlayer tracks={[{ title: "Low Tide", artist: "Pale Harbor", duration: 192 }]} />`,
    props: [
      { name: "tracks", type: "{ title; artist; duration }[]", description: "The queue. A finished track starts the next." },
      { name: "autoPlay", type: "boolean", description: "Default false." },
      { name: "onTrackChange", type: "(index: number) => void", description: "Fires on skip and on a track ending." },
    ],
  },
  {
    slug: "add-button",
    category: "Buttons",
    name: "AddButton",
    description: "Add + that opens into a stepper in place. The plus never moves, so a second tap lands where the first did. At one the minus becomes a bin; hold to repeat.",
    demo: <AddButtonDemo />,
    code: `import { AddButton } from "@ashutoshswamy/smoui";

<AddButton name="Oat milk" max={6} onQuantityChange={(n) => console.log(n)} />`,
    props: [
      { name: "quantity / defaultQuantity", type: "number", description: "Controlled or starting amount. 0 shows Add." },
      { name: "max", type: "number", description: "Most one order can hold. Past it the count shakes and a note appears. Default 9." },
      { name: "name", type: "string", description: "Used in the labels screen readers hear." },
      { name: "label", type: "string", description: "Closed-state text. Default Add." },
      { name: "onQuantityChange", type: "(quantity: number) => void", description: "Fires on every change." },
    ],
  },
  {
    slug: "notch-dial",
    category: "Inputs",
    name: "NotchDial",
    description: "A ticker you drag sideways. Notches slide under a fixed centre mark, the one under it turns accent and tall, and it snaps to the nearest step. A ring fills from zero either way.",
    demo: <NotchDialDemo />,
    code: `import { NotchDial } from "@ashutoshswamy/smoui";

<NotchDial min={-20} max={20} defaultValue={0} onChange={(v) => console.log(v)} />`,
    props: [
      { name: "value / defaultValue", type: "number", description: "Controlled or starting value." },
      { name: "min / max / step", type: "number", description: "Range and step. Default -20, 20, 1." },
      { name: "onChange", type: "(value: number) => void", description: "Fires as the value crosses each notch." },
      { name: "showRing", type: "boolean", description: "The ring above. Default true." },
      { name: "format", type: "(value: number) => string", description: "Readout text. Default signed." },
      { name: "label", type: "string", description: "Accessible name." },
    ],
  },
  {
    slug: "promo-code-field",
    category: "Inputs",
    name: "PromoCodeField",
    description: "A discount-code row. A refusal shakes the field and says why; an accepted code collapses into a chip with what it saved and a way to remove it.",
    demo: <PromoDemo />,
    code: `import { PromoCodeField } from "@ashutoshswamy/smoui";

<PromoCodeField onApply={async (code) => { await api.check(code); return "10% off"; }} />`,
    props: [
      { name: "onApply", type: "(code: string) => Promise<string | void>", description: "Resolve with a short description of the saving; reject with an Error to refuse. The message is shown." },
      { name: "onRemove", type: "() => void", description: "Called when the chip is removed." },
      { name: "placeholder", type: "string", description: "Default Promo code." },
    ],
  },
  {
    slug: "cart-summary",
    category: "Cards",
    name: "CartSummary",
    description: "A small basket. Each row opens its Add button into a stepper, and the subtotal rolls digit by digit up or down with every change.",
    demo: <CartDemo />,
    code: `import { CartSummary } from "@ashutoshswamy/smoui";

<CartSummary items={[{ id: "milk", name: "Oat milk", price: 3.2, detail: "1 L", max: 6 }]} defaultQuantities={{ milk: 1 }} onCheckout={(q) => pay(q)} />`,
    props: [
      { name: "items", type: "{ id; name; detail?; price; max? }[]", description: "The things on offer." },
      { name: "defaultQuantities", type: "Record<string, number>", description: "Starting amounts by id." },
      { name: "currency", type: "string", description: "ISO code. Default USD." },
      { name: "onCheckout", type: "(quantities) => void", description: "Enabled once something is in." },
    ],
  },
  {
    slug: "avatar-picker",
    category: "Inputs",
    name: "AvatarPicker",
    description: "Pick an avatar from a grid. One accent ring glides to your choice, the big preview swaps on a spring, arrow keys move across the grid and Shuffle rolls a random one.",
    demo: <AvatarPickerDemo />,
    code: `import { AvatarPicker } from "@ashutoshswamy/smoui";

<AvatarPicker label="Profile picture" defaultValue="2" onChange={(id) => save(id)} />`,
    props: [
      { name: "label", type: "string", description: "Accessible name for the group." },
      { name: "options", type: "{ id; name; src?; palette? }[]", default: "8 mesh avatars", description: "Choices. Give `src` for photos or `palette` (0-7) for a mesh." },
      { name: "value / defaultValue / onChange", type: "string / string / (id) => void", description: "Selected option id, controlled or not." },
      { name: "size / ringColor", type: "number / string", default: '56 / "var(--smoui-ring, Canvas)"', description: "Choice size, and the gap colour cut around the ring. Match the surface behind." },
    ],
  },
  {
    slug: "avatar-upload",
    category: "Inputs",
    name: "AvatarUpload",
    description: "Drop or choose a photo, then frame it under a crop circle. The stage shows the whole photo, the circle shows what you keep, and three live previews follow every move. Drag, zoom or use the arrow keys.",
    demo: <AvatarUploadDemo />,
    code: `import { AvatarUpload } from "@ashutoshswamy/smoui";

<AvatarUpload
  maxSizeMB={5}
  onSave={async (image, url) => {
    await fetch("/api/avatar", { method: "POST", body: image });
  }}
/>`,
    props: [
      { name: "onSave", type: "(image: Blob, url: string) => void | Promise", description: "Called with the cropped 512px PNG and an object URL. Return a promise to show the saving state." },
      { name: "onRemove", type: "() => void", description: "Called when the photo is removed." },
      { name: "size", type: "number", default: "168", description: "Diameter of the crop circle in px. The stage around it is 1.7 times larger." },
      { name: "maxSizeMB", type: "number", default: "5", description: "Largest file accepted." },
      { name: "label", type: "string", default: '"Profile photo"', description: "Accessible name for the file field." },
    ],
  },
  {
    slug: "phone-input",
    category: "Inputs",
    name: "PhoneInput",
    description: "A phone field with a country picker. Digits take the country's grouping as you type, a pasted +44 number switches the country, and you always get E.164 back.",
    demo: <PhoneDemo />,
    code: `import { PhoneInput } from "@ashutoshswamy/smoui";

<PhoneInput label="Mobile number" defaultCountry="GB" onChange={(e164, valid) => save(e164, valid)} />`,
    props: [
      { name: "label", type: "string", description: "Label above the field." },
      { name: "value / defaultValue", type: "string", description: "E.164 number such as \"+14155550132\", or an empty string." },
      { name: "onChange", type: "(value: string, valid: boolean) => void", description: "Gets the E.164 string and whether every digit is in." },
      { name: "defaultCountry", type: "string", default: "\"US\"", description: "ISO code shown while the field is empty." },
      { name: "countries", type: "PhoneCountry[]", description: "Replace the built-in list. Each has code, name, dial and a mask where # is a digit." },
    ],
  },
  {
    slug: "address-autocomplete",
    category: "Inputs",
    name: "AddressAutocomplete",
    description: "Type a street and pick from live suggestions. Lookups wait for a pause, show a spinner and drop stale answers. Picking confirms the full address underneath.",
    demo: <AddressDemo />,
    code: `import { AddressAutocomplete } from "@ashutoshswamy/smoui";

<AddressAutocomplete
  label="Delivery address"
  source={(q) => fetch(\`/api/places?q=\${q}\`).then((r) => r.json())}
  onChange={setAddress}
/>`,
    props: [
      { name: "source", type: "(query: string) => Address[] | Promise<Address[]>", description: "Your lookup. Wire it to Places, Mapbox or your own table." },
      { name: "label", type: "string", description: "Label above the field." },
      { name: "value / defaultValue", type: "Address | null", description: "The confirmed address: line1, city, region, postcode, country." },
      { name: "onChange", type: "(address: Address | null) => void", description: "Called on pick, and with null when the confirmed address is edited or cleared." },
      { name: "minChars", type: "number", default: "3", description: "Characters typed before the first lookup." },
    ],
  },
  {
    slug: "payment-method-picker",
    category: "Finance",
    name: "PaymentMethodPicker",
    description: "Saved ways to pay as one radio group. A highlight glides to the pick, arrows move between methods, and expired ones are skipped.",
    demo: <PaymentPickerDemo />,
    code: `import { PaymentMethodPicker } from "@ashutoshswamy/smoui";

<PaymentMethodPicker
  label="Pay with"
  methods={[
    { id: "visa", kind: "card", title: "Visa", detail: "•••• 4242", note: "Expires 08/27" },
    { id: "chase", kind: "bank", title: "Chase checking", detail: "Account ending 0912" },
  ]}
  onChange={setMethod}
  onAdd={openAddFlow}
/>`,
    props: [
      { name: "methods", type: "PaymentMethod[]", description: "Each has id, kind (card, bank or wallet), title, detail, an optional note on the right, and disabled." },
      { name: "label", type: "string", description: "Accessible name for the group." },
      { name: "value / defaultValue / onChange", type: "string", description: "The chosen method id." },
      { name: "onAdd", type: "() => void", description: "Adds a last row. Leave it out to hide the row." },
      { name: "addLabel", type: "string", default: "\"Add payment method\"", description: "Text of that row." },
    ],
  },
  {
    slug: "tooltip",
    category: "Overlays",
    name: "Tooltip",
    description: "A short label on hover or keyboard focus. It waits a beat the first time, opens instantly on a neighbour, flips at the screen edge, and Escape dismisses it.",
    demo: <TooltipDemo />,
    code: `import { Tooltip } from "@ashutoshswamy/smoui";

<Tooltip content="Copy link" shortcut="C">
  <button>Share</button>
</Tooltip>`,
    props: [
      { name: "content", type: "ReactNode", description: "The text. Keep it to a sentence." },
      { name: "shortcut", type: "string", description: "Keycap shown after the text." },
      { name: "side", type: "\"top\" | \"bottom\"", default: "\"top\"", description: "Preferred side. It flips when there is no room." },
      { name: "delay", type: "number", default: "450", description: "Wait before the first tooltip opens, in ms." },
    ],
  },
  {
    slug: "token-meter",
    category: "AI",
    name: "TokenMeter",
    description: "How full a context window or budget is. Segments grow on springs inside one bar, the figure rolls to each count, and the bar turns amber near the limit and red past it.",
    demo: <TokenMeterDemo />,
    code: `import { TokenMeter } from "@ashutoshswamy/smoui";

<TokenMeter
  label="Context window"
  limit={128000}
  segments={[
    { label: "System prompt", value: 3200 },
    { label: "Conversation", value: 41800 },
    { label: "Files", value: 12400 },
  ]}
/>`,
    props: [
      { name: "limit", type: "number", description: "Context window or budget." },
      { name: "used", type: "number", description: "Tokens used. Ignored when segments are given." },
      { name: "segments", type: "{ label: string; value: number }[]", description: "Split of the usage. Adds a legend." },
      { name: "warnAt", type: "number", default: "0.8", description: "Share of the limit where the figure turns amber." },
      { name: "label / unit", type: "string", default: "\"Context\" / \"tokens\"", description: "Title and unit text." },
    ],
  },
  {
    slug: "tool-call-card",
    category: "AI",
    name: "ToolCallCard",
    description: "An agent's tool call as one collapsible row. The status swaps between a spinner, a tick and a warning, the run time lands when it finishes, and opening shows the input and the result.",
    demo: <ToolCallDemo />,
    code: `import { ToolCallCard } from "@ashutoshswamy/smoui";

<ToolCallCard
  name="search_orders"
  status="done"
  input={{ customer_id: "cus_8Hq2", limit: 3 }}
  output={{ count: 3 }}
  durationMs={1840}
/>`,
    props: [
      { name: "name", type: "string", description: "The function the model called." },
      { name: "status", type: "\"running\" | \"done\" | \"error\"", description: "Sets the icon and the summary line." },
      { name: "input / output", type: "unknown / ReactNode", description: "Objects print as formatted JSON." },
      { name: "error", type: "string", description: "Shown instead of the output when status is error." },
      { name: "durationMs", type: "number", description: "Run time, shown once it has finished." },
      { name: "defaultOpen", type: "boolean", default: "false", description: "Start expanded." },
    ],
  },
  {
    slug: "attachment-chip",
    category: "AI",
    name: "AttachmentChip",
    description: "A file waiting to be sent. A ring fills around the tile while it uploads, a warning and a Retry button replace it on failure, and remove sits inside the chip.",
    demo: <AttachmentDemo />,
    code: `import { AttachmentChip } from "@ashutoshswamy/smoui";

<AttachmentChip name="deck.pdf" size={2411724} type="application/pdf" onRemove={remove} />
<AttachmentChip name="notes.docx" status="uploading" progress={0.4} />`,
    props: [
      { name: "name", type: "string", description: "File name. Long names truncate with an ellipsis." },
      { name: "size", type: "number", description: "Bytes, shown as KB or MB." },
      { name: "type", type: "string", description: "MIME type, picks the icon." },
      { name: "previewUrl", type: "string", description: "Image preview shown in the tile." },
      { name: "status / progress", type: "\"uploading\" | \"done\" | \"error\" / 0 to 1", default: "\"done\"", description: "Upload state and its ring." },
      { name: "onRemove / onRetry", type: "() => void", description: "Remove button, and Retry on error." },
    ],
  },
  {
    slug: "exchange-rate-chip",
    category: "Finance",
    name: "ExchangeRateChip",
    description: "\"1 USD = 0.9214 EUR\" as a chip. The rate eases to each update, the chip washes green or red for a beat, and a change pill turns with its sign.",
    demo: <RateDemo />,
    code: `import { ExchangeRateChip } from "@ashutoshswamy/smoui";

<ExchangeRateChip from="USD" to="EUR" rate={rate} />`,
    props: [
      { name: "from / to", type: "string", description: "ISO currency codes." },
      { name: "rate", type: "number", description: "How many `to` one `from` buys." },
      { name: "previous", type: "number", description: "Rate a moment ago. Left out, the chip compares with the last rate it saw." },
      { name: "decimals", type: "number", description: "Defaults to 4, or 2 for rates of 100 and up." },
      { name: "swappable", type: "boolean", default: "true", description: "Show the button that flips the pair." },
    ],
  },
  {
    slug: "kpi-grid",
    category: "Data",
    name: "KpiGrid",
    description: "A row of headline numbers. Tiles rise in one after another, then each value counts up, its delta turns with its sign and its trend line draws.",
    demo: <KpiDemo />,
    code: `import { KpiGrid } from "@ashutoshswamy/smoui";

<KpiGrid
  title="This month"
  items={[
    { label: "Revenue", value: 48210, prefix: "$", delta: 12.4, data: [31, 33, 38, 48] },
    { label: "Churn", value: 2.4, suffix: "%", decimals: 1, delta: -0.6 },
  ]}
/>`,
    props: [
      { name: "items", type: "StatCardProps[]", description: "One tile each: label, value, prefix, suffix, decimals, delta and data." },
      { name: "columns", type: "number", description: "Fixed columns. Left out, tiles wrap at 200px minimum." },
      { name: "title", type: "string", description: "Heading above the grid." },
    ],
  },
  {
    slug: "waveform-scrubber",
    category: "Media",
    name: "WaveformScrubber",
    description: "An audio seek bar drawn as a waveform. The played part fills with the accent, hovering previews a time, dragging scrubs, and arrow keys step five seconds.",
    demo: <WaveformDemo />,
    code: `import { WaveformScrubber } from "@ashutoshswamy/smoui";

<WaveformScrubber duration={214} value={time} onChange={(s) => (audio.currentTime = s)} peaks={peaks} />`,
    props: [
      { name: "duration", type: "number", description: "Length in seconds." },
      { name: "value / defaultValue / onChange", type: "number", description: "Playhead in seconds. onChange fires while dragging and on every key press." },
      { name: "peaks", type: "number[]", description: "Bar heights from 0 to 1. Left out, a placeholder shape is drawn." },
      { name: "label", type: "string", default: "\"Seek\"", description: "Accessible name." },
      { name: "height", type: "number", default: "56", description: "Height of the waveform in px." },
    ],
  },
  {
    slug: "volume-control",
    category: "Media",
    name: "VolumeControl",
    description: "A speaker button and a volume track. Dragging or arrow keys set the level, the icon follows it, and the button mutes and brings the old level back.",
    demo: <VolumeDemo />,
    code: `import { VolumeControl } from "@ashutoshswamy/smoui";

<VolumeControl defaultValue={0.6} onChange={(v) => (audio.volume = v)} onMuteChange={(m) => (audio.muted = m)} />`,
    props: [
      { name: "value / defaultValue / onChange", type: "number", description: "Level from 0 to 1." },
      { name: "onMuteChange", type: "(muted: boolean) => void", description: "Fires when the mute button flips." },
    ],
  },
  {
    slug: "track-list",
    category: "Media",
    name: "TrackList",
    description: "Rows of tracks. The loaded one gets a highlight that glides to it and animated bars while it plays, hovering a row turns its number into a play arrow, and arrow keys move between rows.",
    demo: <TrackListDemo />,
    code: `import { TrackList } from "@ashutoshswamy/smoui";

<TrackList label="Album tracks" tracks={tracks} current={id} playing={playing} onSelect={toggleOrLoad} />`,
    props: [
      { name: "tracks", type: "Track[]", description: "Each has id, title, artist and duration in seconds." },
      { name: "current", type: "string", description: "Id of the loaded track." },
      { name: "playing", type: "boolean", default: "false", description: "Animates the bars on the loaded row." },
      { name: "onSelect", type: "(id: string) => void", description: "A row was pressed. Pressing the loaded track should pause or resume." },
      { name: "label", type: "string", description: "Accessible name for the list." },
    ],
  },
  {
    slug: "lyrics-view",
    category: "Media",
    name: "LyricsView",
    description: "Time-synced lyrics. The line being sung is large and sharp, the rest fade and blur with distance, the list glides to keep it centred, and pressing a line seeks to it.",
    demo: <LyricsDemo />,
    code: `import { LyricsView } from "@ashutoshswamy/smoui";

<LyricsView lines={[{ time: 0, text: "First line" }, { time: 4, text: "Second line" }]} currentTime={time} onSeek={seek} />`,
    props: [
      { name: "lines", type: "{ time: number; text: string }[]", description: "Start time in seconds and the text of each line." },
      { name: "currentTime", type: "number", description: "Playhead in seconds." },
      { name: "onSeek", type: "(seconds: number) => void", description: "A line was pressed." },
      { name: "height", type: "number", default: "320", description: "Height of the scrolling area." },
    ],
  },
  {
    slug: "device-approval",
    category: "Auth",
    name: "DeviceApproval",
    description: "The \"was this you?\" card for a sign-in from a new device. The two answers are equal-weight buttons, the pressed one shows a spinner, and the card settles into a tick or a shield.",
    demo: <DeviceDemo />,
    code: `import { DeviceApproval } from "@ashutoshswamy/smoui";

<DeviceApproval device="Chrome on Windows" location="Lisbon, Portugal" when="2 minutes ago" onApprove={approve} onDeny={block} />`,
    props: [
      { name: "device / location / when / ip", type: "string", description: "The facts about the attempt. ip is optional." },
      { name: "onApprove / onDeny", type: "() => void | Promise", description: "Return a promise to show the spinner. Throw an Error to show its message." },
    ],
  },
  {
    slug: "consent-card",
    category: "Auth",
    name: "ConsentCard",
    description: "OAuth-style consent. Each permission is a row you can untick unless it is required, and the allow button counts what you are granting.",
    demo: <ConsentDemo />,
    code: `import { ConsentCard } from "@ashutoshswamy/smoui";

<ConsentCard
  appName="Ledgerly"
  account="your bank account"
  scopes={[{ id: "profile", label: "Your name and email", required: true }, { id: "balances", label: "View balances" }]}
  onAllow={(granted) => authorize(granted)}
  onDeny={cancel}
/>`,
    props: [
      { name: "appName", type: "string", description: "The app asking for access." },
      { name: "appMark", type: "ReactNode", description: "Logo. Defaults to the first letter of the name." },
      { name: "account", type: "string", description: "What is being connected, shown under the title." },
      { name: "scopes", type: "ConsentScope[]", description: "Each has id, label, description and required." },
      { name: "onAllow", type: "(granted: string[]) => void | Promise", description: "Gets the ids left ticked." },
      { name: "onDeny", type: "() => void", description: "Called by the Deny button." },
    ],
  },
  {
    slug: "reset-password-form",
    category: "Auth",
    name: "ResetPasswordForm",
    description: "Choose a new password. The checklist ticks as rules are met, the second field says when it matches, and a rejected save shakes the form and shows why.",
    demo: <ResetDemo />,
    code: `import { ResetPasswordForm } from "@ashutoshswamy/smoui";

<ResetPasswordForm onSubmit={(password) => api.resetPassword(token, password)} />`,
    props: [
      { name: "onSubmit", type: "(password: string) => void | Promise", description: "Resolve to succeed. Throw an Error to show its message." },
      { name: "title / description", type: "string", description: "Heading and the line under it." },
      { name: "minLength", type: "number", default: "8", description: "Fewest characters." },
    ],
  },
  {
    slug: "two-factor-setup",
    category: "Auth",
    name: "TwoFactorSetup",
    description: "Two steps in one card: scan the code or copy the key, then type the digits from the app. Wrong digits shake the cells with the reason, the right ones finish with a shield.",
    demo: <TwoFactorDemo />,
    code: `import { TwoFactorSetup } from "@ashutoshswamy/smoui";

<TwoFactorSetup qr={<QRCodeSVG value={otpauthUrl} size={144} />} secret="JBSWY3DPEHPK3PXP" onVerify={(code) => api.verifyTotp(code)} />`,
    props: [
      { name: "qr", type: "ReactNode", description: "The QR code. Render it with your own QR library." },
      { name: "secret", type: "string", description: "The same secret as text, shown in groups of four behind a toggle." },
      { name: "onVerify", type: "(code: string) => void | Promise", description: "Resolve when the code is right. Throw an Error to show its message." },
      { name: "length", type: "number", default: "6", description: "Digits in the code." },
    ],
  },
  {
    slug: "border-beam",
    category: "Effects",
    name: "BorderBeam",
    description: "A light that runs around the edge of whatever it wraps, at an even pace along straight sides and rounded corners alike. Reduced motion parks it still.",
    demo: <BeamDemo />,
    code: `import { BorderBeam } from "@ashutoshswamy/smoui";

<BorderBeam radius={24} duration={5}>
  <Card />
</BorderBeam>`,
    props: [
      { name: "radius", type: "number", default: "24", description: "Corner radius in px. Match your content." },
      { name: "duration", type: "number", default: "5", description: "Seconds per lap." },
      { name: "thickness", type: "number", default: "2", description: "Line width in px." },
      { name: "length", type: "number", default: "90", description: "Beam length in px." },
      { name: "color", type: "string", description: "Defaults to the accent." },
    ],
  },
  {
    slug: "starfield",
    category: "Effects",
    name: "Starfield",
    description: "A canvas of stars. Near stars drift faster and lean further from the pointer, each twinkles on its own beat, and it follows the text color.",
    demo: <StarfieldDemo />,
    code: `import { Starfield } from "@ashutoshswamy/smoui";

<div style={{ color: "white", background: "#0b0d14" }}>
  <Starfield height={320} count={160} />
</div>`,
    props: [
      { name: "count", type: "number", default: "140", description: "Number of stars." },
      { name: "speed", type: "number", default: "1", description: "Drift multiplier. 0 keeps only the twinkle." },
      { name: "parallax", type: "number", default: "24", description: "How far the field leans from the pointer, in px." },
      { name: "height", type: "number | string", default: "280", description: "Height of the canvas." },
    ],
  },
  {
    slug: "image-trail",
    category: "Effects",
    name: "ImageTrail",
    description: "Moving the pointer across the area drops items along its path. Each pops in tilted, holds a moment, then shrinks away, and only a few live at once.",
    demo: <TrailDemo />,
    code: `import { ImageTrail } from "@ashutoshswamy/smoui";

<ImageTrail height={320} items={photos.map((src) => <img src={src} alt="" />)}>
  <h2>Selected work</h2>
</ImageTrail>`,
    props: [
      { name: "items", type: "ReactNode[]", description: "What gets dropped, in turn. Make each fill its box." },
      { name: "size", type: "number", default: "96", description: "Width and height of each drop, px." },
      { name: "gap", type: "number", default: "70", description: "Pointer travel between drops, px." },
      { name: "max", type: "number", default: "7", description: "How many stay on screen at once." },
      { name: "children", type: "ReactNode", description: "Content under the trail." },
    ],
  },
  {
    slug: "water-level",
    category: "Data",
    name: "WaterLevel",
    description: "A vessel that fills with water. Two waves drift past each other, the surface sloshes when the level changes, the percentage flips to a light ink as the water passes behind it, and the water turns amber when it runs low.",
    demo: <WaterDemo />,
    code: `import { WaterLevel } from "@ashutoshswamy/smoui";

<WaterLevel value={62} max={200} unit="L" low={0.2} label="Rainwater tank" />
<WaterLevel value={62} max={200} shape="circle" size={120} />`,
    props: [
      { name: "value", type: "number", description: "Current amount, 0 to max." },
      { name: "max", type: "number", default: "100", description: "The full amount." },
      { name: "shape", type: "\"tank\" | \"circle\"", default: "\"tank\"", description: "Rounded tank or round flask." },
      { name: "size", type: "number", default: "150", description: "Width in px. A tank is 1.3 times as tall." },
      { name: "unit", type: "string", description: "Adds an \"x of y unit\" line under the vessel." },
      { name: "low", type: "number", description: "Share of full (0 to 1) below which the water turns amber." },
      { name: "label", type: "string", default: "\"Water level\"", description: "Accessible name." },
    ],
  },
  {
    slug: "approval-gate",
    category: "AI",
    name: "ApprovalGate",
    description: "An agent asks before it runs a tool. Review the input, edit it, approve once or always, or deny; the card settles into its decision.",
    demo: <ApprovalDemo />,
    code: `import { ApprovalGate } from "@ashutoshswamy/smoui";

<ApprovalGate name="send_email" risk="high" input={{ to: "mara@northfield.co" }} onApprove={(input, always) => run(input)} />`,
    props: [
      { name: "name", type: "string", description: "The tool the agent wants to run." },
      { name: "input", type: "unknown", description: "Arguments. Objects print as JSON and can be edited." },
      { name: "risk", type: "\"low\" | \"medium\" | \"high\"", description: "Sets the risk label and its colour." },
      { name: "onApprove", type: "(input, always) => void", description: "Gets the edited input and the always-allow choice." },
      { name: "onDeny", type: "() => void", description: "Called when denied." },
    ],
  },
  {
    slug: "plan-list",
    category: "AI",
    name: "PlanList",
    description: "The agent's plan as a live checklist. Steps move pending, running, done, failed or skipped; unstarted steps can be dragged or skipped.",
    demo: <PlanDemo />,
    code: `import { PlanList } from "@ashutoshswamy/smoui";

<PlanList steps={steps} onReorder={setSteps} onSkip={skip} />`,
    props: [
      { name: "steps", type: "PlanStep[]", description: "id, title, optional detail and status." },
      { name: "onReorder", type: "(steps) => void", description: "Enables dragging steps that have not started." },
      { name: "onSkip", type: "(id) => void", description: "Adds a skip button to pending steps." },
      { name: "title", type: "string", description: "Heading. Defaults to Plan." },
    ],
  },
  {
    slug: "agent-trace",
    category: "AI",
    name: "AgentTrace",
    description: "A run as a waterfall. Spans nest under the step that started them, bars sit at their real start and length, parents fold away children.",
    demo: <TraceDemo />,
    code: `import { AgentTrace } from "@ashutoshswamy/smoui";

<AgentTrace spans={[{ id: "r", name: "agent", kind: "agent", start: 0, end: 9400, children }]} />`,
    props: [
      { name: "spans", type: "TraceSpan[]", description: "name, kind (agent, llm, tool), start and end in ms, optional tokens, error and children." },
    ],
  },
  {
    slug: "subagent-panel",
    category: "AI",
    name: "SubagentPanel",
    description: "Child agents side by side. Each lane shows its task, status and a live log tail, and a running lane can be cancelled.",
    demo: <SubagentDemo />,
    code: `import { SubagentPanel } from "@ashutoshswamy/smoui";

<SubagentPanel agents={agents} onCancel={cancel} />`,
    props: [
      { name: "agents", type: "Subagent[]", description: "id, name, task, status and log lines." },
      { name: "onCancel", type: "(id) => void", description: "Adds a cancel button to running lanes." },
      { name: "tail", type: "number", description: "Log lines shown. Defaults to 3." },
    ],
  },
  {
    slug: "terminal-output",
    category: "AI",
    name: "TerminalOutput",
    description: "Streaming shell output with ANSI colours, a copy button, folding for long output and a closing exit code.",
    demo: <TerminalDemo />,
    code: `import { TerminalOutput } from "@ashutoshswamy/smoui";

<TerminalOutput command="npm test" output={text} exitCode={0} />`,
    props: [
      { name: "command", type: "string", description: "Shown in the header." },
      { name: "output", type: "string", description: "Raw output. ANSI colours and bold are read." },
      { name: "exitCode", type: "number", description: "Set once finished." },
      { name: "running", type: "boolean", description: "Shows a spinner and keeps the latest output in view." },
      { name: "maxLines", type: "number", description: "Lines before Show all. Defaults to 12." },
    ],
  },
  {
    slug: "file-diff-card",
    category: "AI",
    name: "FileDiffCard",
    description: "An edit the agent proposes to one file. Accept or reject each hunk, or accept them all.",
    demo: <DiffCardDemo />,
    code: `import { FileDiffCard } from "@ashutoshswamy/smoui";

<FileDiffCard path="src/tax.ts" hunks={hunks} onDecide={(id, v) => save(id, v)} />`,
    props: [
      { name: "path", type: "string", description: "File name." },
      { name: "hunks", type: "DiffHunk[]", description: "id, optional header and lines typed add, del or ctx." },
      { name: "onDecide", type: "(hunkId, decision) => void", description: "Called per hunk." },
    ],
  },
  {
    slug: "memory-panel",
    category: "AI",
    name: "MemoryPanel",
    description: "What an agent remembers, in plain sentences. Pin, edit in place or forget; pinned memories float to the top.",
    demo: <MemoryDemo />,
    code: `import { MemoryPanel } from "@ashutoshswamy/smoui";

<MemoryPanel defaultValue={items} onChange={save} />`,
    props: [
      { name: "value / defaultValue", type: "MemoryItem[]", description: "id, text, optional source and pinned." },
      { name: "onChange", type: "(items) => void", description: "Called after every pin, edit or removal." },
      { name: "title", type: "string", description: "Heading. Defaults to Memory." },
    ],
  },
  {
    slug: "agent-status-pill",
    category: "AI",
    name: "AgentStatusPill",
    description: "One pill for what an agent is doing: ready, thinking, using a tool, waiting on you or failed. The glyph and width morph between states.",
    demo: <StatusDemo />,
    code: `import { AgentStatusPill } from "@ashutoshswamy/smoui";

<AgentStatusPill state="tool" label="Running search_orders" />`,
    props: [
      { name: "state", type: "\"idle\" | \"thinking\" | \"tool\" | \"waiting\" | \"error\"", description: "Current state." },
      { name: "label", type: "string", description: "Replaces the default wording." },
    ],
  },
  {
    slug: "run-controls",
    category: "AI",
    name: "RunControls",
    description: "Pause or resume, stop, then retry once a run has ended, with elapsed time and step count.",
    demo: <RunDemo />,
    code: `import { RunControls } from "@ashutoshswamy/smoui";

<RunControls status="running" elapsedMs={41000} step={4} steps={9} onPause={pause} onStop={stop} />`,
    props: [
      { name: "status", type: "\"running\" | \"paused\" | \"done\" | \"error\"", description: "Run state." },
      { name: "elapsedMs", type: "number", description: "You drive it; the bar formats it." },
      { name: "step / steps", type: "number", description: "Progress text." },
      { name: "onPause / onResume / onStop / onRetry", type: "() => void", description: "Button handlers." },
    ],
  },
  {
    slug: "error-retry-card",
    category: "AI",
    name: "ErrorRetryCard",
    description: "A failed tool call with a way forward: retry as is, edit the arguments and retry, or skip.",
    demo: <ErrorCardDemo />,
    code: `import { ErrorRetryCard } from "@ashutoshswamy/smoui";

<ErrorRetryCard name="refund_payment" message="Refund window closed." input={args} onRetry={retry} />`,
    props: [
      { name: "name", type: "string", description: "The tool that failed." },
      { name: "message", type: "string", description: "What went wrong." },
      { name: "input", type: "string", description: "Arguments. Enables Edit and retry." },
      { name: "onRetry / onRetryEdited / onSkip", type: "function", description: "Actions." },
    ],
  },
  {
    slug: "agent-picker",
    category: "AI",
    name: "AgentPicker",
    description: "Choose which agent takes the job. Cards show purpose, tools and cost; a marker slides between them and arrow keys move.",
    demo: <AgentPickerDemo />,
    code: `import { AgentPicker } from "@ashutoshswamy/smoui";

<AgentPicker label="Agent" agents={agents} onChange={setAgent} />`,
    props: [
      { name: "agents", type: "AgentOption[]", description: "id, name, description, optional tools and meta." },
      { name: "value / defaultValue", type: "string", description: "Selected id." },
      { name: "onChange", type: "(id) => void", description: "Called on selection." },
      { name: "label", type: "string", description: "Accessible group name." },
    ],
  },
  {
    slug: "branch-switcher",
    category: "AI",
    name: "BranchSwitcher",
    description: "\"2 / 3\" for a regenerated reply. Step through versions with the arrows; the count rolls in the direction you moved.",
    demo: <BranchDemo />,
    code: `import { BranchSwitcher } from "@ashutoshswamy/smoui";

<BranchSwitcher index={i} count={3} onChange={setI} onRegenerate={again} />`,
    props: [
      { name: "index", type: "number", description: "Zero-based version shown." },
      { name: "count", type: "number", description: "Number of versions." },
      { name: "onChange", type: "(index) => void", description: "Called on arrow press." },
      { name: "onRegenerate", type: "() => void", description: "Adds a regenerate button." },
    ],
  },
  {
    slug: "citation",
    category: "AI",
    name: "Citation",
    description: "An inline numbered marker for a claim. Rest on it for the source title, host and passage; click to open the page.",
    demo: <CitationDemo />,
    code: `import { Citation } from "@ashutoshswamy/smoui";

<Citation n={1} title="Refund policy" href="https://example.com/refunds" snippet="Median fell to 2.2 days." />`,
    props: [
      { name: "n", type: "number", description: "Marker number." },
      { name: "title / href", type: "string", description: "Source." },
      { name: "snippet", type: "string", description: "The passage the claim rests on." },
    ],
  },
  {
    slug: "cost-meter",
    category: "AI",
    name: "CostMeter",
    description: "Running cost of a run against its budget. The bar eases as spend climbs, turns amber near the cap and red past it.",
    demo: <CostDemo />,
    code: `import { CostMeter } from "@ashutoshswamy/smoui";

<CostMeter spent={0.62} budget={1.2} tokens={25400} />`,
    props: [
      { name: "spent", type: "number", description: "Spend so far." },
      { name: "budget", type: "number", description: "Cap for the run." },
      { name: "tokens", type: "number", description: "Token count." },
      { name: "currency", type: "string", description: "ISO code. Defaults to USD." },
      { name: "warnAt", type: "number", description: "Share where the bar turns amber. Defaults to 0.8." },
    ],
  },
  {
    slug: "question-prompt",
    category: "AI",
    name: "QuestionPrompt",
    description: "A clarifying question from the agent. Tap one or several options, or type your own, then send; skip lets it use its best guess.",
    demo: <QuestionDemo />,
    code: `import { QuestionPrompt } from "@ashutoshswamy/smoui";

<QuestionPrompt question="Which environment?" options={options} allowOther onSubmit={answer} />`,
    props: [
      { name: "question", type: "string", description: "The question." },
      { name: "options", type: "QuestionOption[]", description: "id, label, optional hint." },
      { name: "multiple", type: "boolean", description: "Allow several answers." },
      { name: "allowOther", type: "boolean", description: "Adds a free-text row." },
      { name: "onSubmit / onSkip", type: "function", description: "Gets { ids, other }." },
    ],
  },
];

/** The registry in A to Z order by name: what the gallery lists and what the docs pages step through. */
export const sortedRegistry: Entry[] = [...registry].sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
