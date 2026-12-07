import {
  AlertIcon,
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  CheckIcon,
  CheckboxIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  CircleIcon,
  CodeIcon,
  CopyIcon,
  DashIcon,
  DeviceDesktopIcon,
  DotFillIcon,
  EyeClosedIcon,
  EyeIcon,
  FileCodeIcon,
  FileDirectoryIcon,
  FileIcon,
  GearIcon,
  HomeFillIcon,
  HomeIcon,
  InfoIcon,
  KeyboardIcon,
  KebabHorizontalIcon,
  LightBulbIcon,
  LinkExternalIcon,
  MarkGithubIcon,
  MoonIcon,
  PaintbrushIcon,
  PencilIcon,
  PlugIcon,
  PlusIcon,
  QuestionIcon,
  ResetIcon,
  ReportIcon,
  SearchIcon,
  SquareIcon,
  StopIcon,
  SunIcon,
  TerminalIcon,
  TriangleDownIcon,
  TriangleLeftIcon,
  TriangleRightIcon,
  TriangleUpIcon,
  WikipediaIcon,
  XIcon,
} from "@asd14/ui"
import type { FC } from "react"

import css from "./index.module.css"

const OCTICONS = [
  ["AlertIcon", AlertIcon],
  ["ArrowDownIcon", ArrowDownIcon],
  ["ArrowLeftIcon", ArrowLeftIcon],
  ["ArrowRightIcon", ArrowRightIcon],
  ["ArrowUpIcon", ArrowUpIcon],
  ["CheckIcon", CheckIcon],
  ["CheckboxIcon", CheckboxIcon],
  ["ChevronDownIcon", ChevronDownIcon],
  ["ChevronLeftIcon", ChevronLeftIcon],
  ["ChevronRightIcon", ChevronRightIcon],
  ["ChevronUpIcon", ChevronUpIcon],
  ["CircleIcon", CircleIcon],
  ["CodeIcon", CodeIcon],
  ["CopyIcon", CopyIcon],
  ["DashIcon", DashIcon],
  ["DeviceDesktopIcon", DeviceDesktopIcon],
  ["DotFillIcon", DotFillIcon],
  ["EyeClosedIcon", EyeClosedIcon],
  ["EyeIcon", EyeIcon],
  ["FileCodeIcon", FileCodeIcon],
  ["FileDirectoryIcon", FileDirectoryIcon],
  ["FileIcon", FileIcon],
  ["GearIcon", GearIcon],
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
  ["PlugIcon", PlugIcon],
  ["PlusIcon", PlusIcon],
  ["QuestionIcon", QuestionIcon],
  ["ReportIcon", ReportIcon],
  ["SearchIcon", SearchIcon],
  ["SquareIcon", SquareIcon],
  ["StopIcon", StopIcon],
  ["SunIcon", SunIcon],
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
  ["ResetIcon", ResetIcon],
] as const

const BRAND_ICONS = [["WikipediaIcon", WikipediaIcon]] as const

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
