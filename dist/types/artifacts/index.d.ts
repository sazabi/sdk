/**
 * @sazabi/artifacts - Artifact name constants and helpers for AI agent
 * visualizations.
 *
 * This package provides the canonical artifact name constants used across
 * the system for identifying artifact types, plus artifact-kind helpers
 * such as issue card extraction.
 */
import { ARTIFACT_NAMES } from "./artifact-names.js";
export { ARTIFACT_NAMES } from "./artifact-names.js";
/**
 * Max length for AI-generated timeseries artifact titles.
 */
export declare const TIMESERIES_TITLE_MAX_LENGTH = 80;
/**
 * Union type of all valid artifact names.
 */
export type ArtifactName = (typeof ARTIFACT_NAMES)[keyof typeof ARTIFACT_NAMES];
/**
 * All artifact name values. Single source of truth for the read-side name
 * enums/sets so they cannot drift from `ARTIFACT_NAMES`.
 */
export declare const ARTIFACT_NAME_VALUES: ("alert_card" | "code_diff" | "custom" | "github_entity" | "integration_required" | "issue_card" | "log_detail" | "mdx" | "secret_input" | "table" | "timeseries")[];
/**
 * Artifact names a NEW artifact write may use. End state: only `mdx`.
 *
 * Every entry except `mdx` is pending migration — remove it as its producing
 * tool is deleted or refactored to emit an `mdx` descriptor (see
 * docs/design/agent/mdx-artifact-contract). `code_diff`, `alert_card`,
 * `issue_card`, `secret_input`, `custom`, and `github_entity` are intentionally
 * absent: they have no live producer and are read-legacy only.
 */
export declare const WRITEABLE_ARTIFACT_NAMES: Set<ArtifactName>;
/**
 * Identity of historical issue-body messages. New issue threads carry only an
 * IssueCardRef; reports live on issue events. Readers retain this predicate to
 * hide legacy duplicate reports without deleting persisted conversation data.
 */
export declare const INLINE_ISSUE_BODY_TOOL_CALL_PREFIX = "trigger_issue_content:";
/** Builds a historical issue-body id for legacy-data fixtures. */
export declare const buildInlineIssueBodyToolCallId: (issueId: string) => string;
/** True when a tool-call id belongs to an issue's inlined-body thread message. */
export declare const isInlineIssueBodyToolCallId: (value: unknown) => boolean;
export { IMAGE_FILE_MAX_BYTES, imageContentTypeFromPath, normalizeProjectStoreImagePath, } from "./artifact-image-path.js";
export { normalizeProjectStoreVideoPath, VIDEO_FILE_MAX_BYTES, videoContentTypeFromPath, } from "./artifact-video-path.js";
export { ARTIFACT_FILE_MAX_BYTES, normalizeCustomArtifactPath, } from "./custom-artifact-path.js";
export { artifactDataSchemaByType, artifactDefinitionSchema, artifactViewSchemaByType, describeInvalidArtifactDefinition, queryArtifactV2Schema, queryColumnSpecIssues, renderableArtifactSchema, BAR_ARTIFACT_MAX_CATEGORIES, GAUGE_RESTING_TONE, PIE_ARTIFACT_MAX_SLICES, TREEMAP_ARTIFACT_MAX_TILES, HEATMAP_ARTIFACT_MAX_COLUMNS, HEATMAP_ARTIFACT_MAX_ROWS, SERIES_ARTIFACT_MAX_POINTS, SERIES_ARTIFACT_MAX_SERIES, seriesArtifactPointSchema, seriesArtifactSeriesSchema, SUPPORTED_QUERY_ARTIFACT_TYPES, staticArtifactDefinitionSchema, staticArtifactV2Schema, TABLE_ARTIFACT_MAX_COLUMNS, TABLE_ARTIFACT_MAX_ROWS, type ArtifactDataByType, type ArtifactDefinition, type ArtifactViewByType, type PieSlice, type HeatmapRow, type GaugeThreshold, type QueryArtifact, type QueryArtifactV2, type QueryColumnSpecIssue, type RenderableArtifact, type SeriesArtifactPoint, type SeriesArtifactSeries, type StaticArtifact, type StaticArtifactDefinition, type StaticArtifactV2, type SupportedArtifactType, type SupportedQueryArtifactType, } from "./artifact-definition.js";
export { renderableArtifactPoints, toRenderableArtifact, } from "./renderable-artifact.js";
export { extractIssueCardIssueIds } from "./issue-card.js";
export { areaChartArtifactFileSchema, areaChartDataSchema, chartSeriesSchema, CHART_NAME_MAX_LENGTH, chartToneSchema, flameChartArtifactFileSchema, flameChartDataSchema, graphChartArtifactFileSchema, graphChartDataSchema, graphEdgeSchema, graphNodeSchema, hierarchyItemSchema, seriesPointSchema, timelineItemSchema, treemapChartArtifactFileSchema, treemapChartDataSchema, universalChartArtifactFileSchema, waterfallChartArtifactFileSchema, waterfallChartDataSchema, type AreaChartData, type ChartTone, type FlameChartData, type GraphChartData, type GraphEdge, type GraphNode, type HierarchyItem, type SeriesPoint, type TimelineItem, type TreemapChartData, type UniversalChartArtifactFile, type WaterfallChartData, } from "./chart-data.js";
export { normalizeArtifactsRelativePath } from "./normalize-artifacts-relative-path.js";
export { SANDBOX_ARTIFACTS_PATH } from "./paths.js";
export { type ProjectStoreMediaKind, type ResolvedProjectStoreMediaPath, resolveProjectStoreMediaPath, } from "./resolve-project-store-media-path.js";
export { tableViewSchema, tableColumnLinkSchema, tableFormulaSchema, tableRowKindSchema, isSafeTableLinkHref, type TableView, type TableColumnLink, type TableFormula, } from "./table-view.js";
export { tableDatasetSchema, type TableDataset, type TableDatasetExpression, type TableDatasetFilter, } from "./table-dataset.js";
