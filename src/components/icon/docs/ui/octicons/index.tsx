import {
  AlertIcon,
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowSwitchIcon,
  ArrowUpIcon,
  CheckIcon,
  CheckboxIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  CircleIcon,
  ClaudeIcon,
  ClockIcon,
  CodeIcon,
  CopyIcon,
  CpuIcon,
  DashIcon,
  DatabaseIcon,
  DeviceDesktopIcon,
  DotFillIcon,
  EyeClosedIcon,
  EyeIcon,
  FileCodeIcon,
  FileDirectoryIcon,
  FileIcon,
  GearIcon,
  GlobeIcon,
  GraphIcon,
  HomeFillIcon,
  HomeIcon,
  InfoIcon,
  KeyboardIcon,
  KebabHorizontalIcon,
  LeftBrainIcon,
  LightBulbIcon,
  LinkExternalIcon,
  MarkGithubIcon,
  MoonIcon,
  NodejsIcon,
  PaintbrushIcon,
  PencilIcon,
  PlayIcon,
  PlugIcon,
  PlusIcon,
  PostgresqlIcon,
  QuestionIcon,
  RedisIcon,
  ResetIcon,
  ReportIcon,
  RightBrainIcon,
  ScreenFullIcon,
  SearchIcon,
  SparkleFillIcon,
  SqliteIcon,
  SquareIcon,
  StopIcon,
  SunIcon,
  TableIcon,
  TerminalIcon,
  TriangleDownIcon,
  TriangleLeftIcon,
  TriangleRightIcon,
  TriangleUpIcon,
  WikipediaIcon,
  XIcon,
} from "@mtnt/ui"
import type { FC } from "react"

import css from "./index.module.css"

const OCTICONS = [
  ["AlertIcon", AlertIcon],
  ["ArrowDownIcon", ArrowDownIcon],
  ["ArrowLeftIcon", ArrowLeftIcon],
  ["ArrowRightIcon", ArrowRightIcon],
  ["ArrowSwitchIcon", ArrowSwitchIcon],
  ["ArrowUpIcon", ArrowUpIcon],
  ["CheckIcon", CheckIcon],
  ["CheckboxIcon", CheckboxIcon],
  ["ChevronDownIcon", ChevronDownIcon],
  ["ChevronLeftIcon", ChevronLeftIcon],
  ["ChevronRightIcon", ChevronRightIcon],
  ["ChevronUpIcon", ChevronUpIcon],
  ["CircleIcon", CircleIcon],
  ["ClockIcon", ClockIcon],
  ["CodeIcon", CodeIcon],
  ["CopyIcon", CopyIcon],
  ["CpuIcon", CpuIcon],
  ["DashIcon", DashIcon],
  ["DatabaseIcon", DatabaseIcon],
  ["DeviceDesktopIcon", DeviceDesktopIcon],
  ["DotFillIcon", DotFillIcon],
  ["EyeClosedIcon", EyeClosedIcon],
  ["EyeIcon", EyeIcon],
  ["FileCodeIcon", FileCodeIcon],
  ["FileDirectoryIcon", FileDirectoryIcon],
  ["FileIcon", FileIcon],
  ["GearIcon", GearIcon],
  ["GlobeIcon", GlobeIcon],
  ["GraphIcon", GraphIcon],
  ["HomeFillIcon", HomeFillIcon],
  ["HomeIcon", HomeIcon],
  ["InfoIcon", InfoIcon],
  ["KebabHorizontalIcon", KebabHorizontalIcon],
  ["LightBulbIcon", LightBulbIcon],
  ["LinkExternalIcon", LinkExternalIcon],
  ["MarkGithubIcon", MarkGithubIcon],
  ["MoonIcon", MoonIcon],
  ["PaintbrushIcon", PaintbrushIcon],
  ["PencilIcon", PencilIcon],
  ["PlayIcon", PlayIcon],
  ["PlugIcon", PlugIcon],
  ["PlusIcon", PlusIcon],
  ["QuestionIcon", QuestionIcon],
  ["ReportIcon", ReportIcon],
  ["ScreenFullIcon", ScreenFullIcon],
  ["SearchIcon", SearchIcon],
  ["SparkleFillIcon", SparkleFillIcon],
  ["SquareIcon", SquareIcon],
  ["StopIcon", StopIcon],
  ["SunIcon", SunIcon],
  ["TableIcon", TableIcon],
  ["TerminalIcon", TerminalIcon],
  ["TriangleDownIcon", TriangleDownIcon],
  ["TriangleLeftIcon", TriangleLeftIcon],
  ["TriangleRightIcon", TriangleRightIcon],
  ["TriangleUpIcon", TriangleUpIcon],
  ["XIcon", XIcon],
] as const

/**
 * Every Octicon component of the kit, with the name to import. The icon is
 * decorative: the visible name beside it already names it, so a `label` would
 * make a screen reader say the name twice.
 *
 * @example
 * <Octicons />
 */
// The brand icons of the kit, from simple-icons
const KIT_ICONS = [
  ["KeyboardIcon", KeyboardIcon],
  ["LeftBrainIcon", LeftBrainIcon],
  ["ResetIcon", ResetIcon],
  ["RightBrainIcon", RightBrainIcon],
] as const

const BRAND_ICONS = [
  ["ClaudeIcon", ClaudeIcon],
  ["NodejsIcon", NodejsIcon],
  ["PostgresqlIcon", PostgresqlIcon],
  ["RedisIcon", RedisIcon],
  ["SqliteIcon", SqliteIcon],
  ["WikipediaIcon", WikipediaIcon],
] as const

/**
 * The icons the kit draws itself, with the name to import, as `Octicons`
 * lists its own.
 *
 * @example
 * <KitIcons />
 */
const KitIcons: FC = () => (
  <ul className={css["grid"]}>
    {KIT_ICONS.map(([name, Icon]) => (
      <li key={name} className={css["cell"]}>
        <Icon /> {name}
      </li>
    ))}
  </ul>
)

/**
 * The brand icons of the kit, with the name to import, as `Octicons` lists
 * its own.
 *
 * @example
 * <BrandIcons />
 */
const BrandIcons: FC = () => (
  <ul className={css["grid"]}>
    {BRAND_ICONS.map(([name, Icon]) => (
      <li key={name} className={css["cell"]}>
        <Icon /> {name}
      </li>
    ))}
  </ul>
)

const Octicons: FC = () => (
  <ul className={css["grid"]}>
    {OCTICONS.map(([name, Icon]) => (
      <li key={name} className={css["cell"]}>
        <Icon /> {name}
      </li>
    ))}
  </ul>
)

export { BrandIcons, KitIcons, Octicons }
