import { z } from "zod";
export declare const ArtifactRefSchema: z.ZodString;
export declare const DATASET_COMPONENTS: readonly ["Chart", "Heatmap", "Table", "Metric", "PieChart", "FlameChart", "TreemapChart", "WaterfallChart", "GraphChart", "ServiceHealth"];
export declare const DatasetSummarySchema: z.ZodObject<{
    id: z.ZodNumber;
    component: z.ZodEnum<{
        Chart: "Chart";
        FlameChart: "FlameChart";
        GraphChart: "GraphChart";
        Heatmap: "Heatmap";
        Metric: "Metric";
        PieChart: "PieChart";
        ServiceHealth: "ServiceHealth";
        Table: "Table";
        TreemapChart: "TreemapChart";
        WaterfallChart: "WaterfallChart";
    }>;
    part: z.ZodOptional<z.ZodEnum<{
        edges: "edges";
        nodes: "nodes";
        trend: "trend";
    }>>;
    title: z.ZodNullable<z.ZodString>;
    line: z.ZodNullable<z.ZodNumber>;
    encoding: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>, z.ZodBoolean]>>>;
    columns: z.ZodArray<z.ZodString>;
    rowCount: z.ZodNumber;
}, z.core.$strip>;
export declare const DatasetSchema: z.ZodObject<{
    id: z.ZodNumber;
    component: z.ZodEnum<{
        Chart: "Chart";
        FlameChart: "FlameChart";
        GraphChart: "GraphChart";
        Heatmap: "Heatmap";
        Metric: "Metric";
        PieChart: "PieChart";
        ServiceHealth: "ServiceHealth";
        Table: "Table";
        TreemapChart: "TreemapChart";
        WaterfallChart: "WaterfallChart";
    }>;
    part: z.ZodOptional<z.ZodEnum<{
        edges: "edges";
        nodes: "nodes";
        trend: "trend";
    }>>;
    title: z.ZodNullable<z.ZodString>;
    line: z.ZodNullable<z.ZodNumber>;
    encoding: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>, z.ZodBoolean]>>>;
    columns: z.ZodArray<z.ZodString>;
    rowCount: z.ZodNumber;
    rows: z.ZodArray<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodNull]>>>;
}, z.core.$strip>;
export declare const ArtifactSummarySchema: z.ZodObject<{
    ref: z.ZodString;
    kind: z.ZodEnum<{
        mdx: "mdx";
    }>;
    title: z.ZodNullable<z.ZodString>;
    displayMode: z.ZodNullable<z.ZodEnum<{
        inline: "inline";
        page: "page";
    }>>;
    pageId: z.ZodNullable<z.ZodString>;
    legacy: z.ZodBoolean;
    datasets: z.ZodArray<z.ZodObject<{
        id: z.ZodNumber;
        component: z.ZodEnum<{
            Chart: "Chart";
            FlameChart: "FlameChart";
            GraphChart: "GraphChart";
            Heatmap: "Heatmap";
            Metric: "Metric";
            PieChart: "PieChart";
            ServiceHealth: "ServiceHealth";
            Table: "Table";
            TreemapChart: "TreemapChart";
            WaterfallChart: "WaterfallChart";
        }>;
        part: z.ZodOptional<z.ZodEnum<{
            edges: "edges";
            nodes: "nodes";
            trend: "trend";
        }>>;
        title: z.ZodNullable<z.ZodString>;
        line: z.ZodNullable<z.ZodNumber>;
        encoding: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>, z.ZodBoolean]>>>;
        columns: z.ZodArray<z.ZodString>;
        rowCount: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const DATASET_ROW_LIMIT_DEFAULT = 500;
export declare const DATASET_ROW_LIMIT_MAX = 5000;
/** `get` trims rows to fit this many bytes of JSON and sets `rowsTruncated`. */
export declare const DATASET_GET_MAX_BYTES: number;
/** `download` answers `BAD_REQUEST` above this size and asks for one dataset. */
export declare const DATASET_DOWNLOAD_MAX_BYTES: number;
export declare const GetArtifactDatasetsInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    ref: z.ZodString;
    dataset: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    rowOffset: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    rowLimit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    includeSource: z.ZodDefault<z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>>;
}, z.core.$strip>;
export type GetArtifactDatasetsInput = z.infer<typeof GetArtifactDatasetsInputSchema>;
export declare const GetArtifactDatasetsOutputSchema: z.ZodObject<{
    ref: z.ZodString;
    kind: z.ZodEnum<{
        mdx: "mdx";
    }>;
    title: z.ZodNullable<z.ZodString>;
    displayMode: z.ZodNullable<z.ZodEnum<{
        inline: "inline";
        page: "page";
    }>>;
    pageId: z.ZodNullable<z.ZodString>;
    legacy: z.ZodBoolean;
    threadId: z.ZodNullable<z.ZodString>;
    messageId: z.ZodNullable<z.ZodString>;
    issueId: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodString;
    datasets: z.ZodArray<z.ZodObject<{
        id: z.ZodNumber;
        component: z.ZodEnum<{
            Chart: "Chart";
            FlameChart: "FlameChart";
            GraphChart: "GraphChart";
            Heatmap: "Heatmap";
            Metric: "Metric";
            PieChart: "PieChart";
            ServiceHealth: "ServiceHealth";
            Table: "Table";
            TreemapChart: "TreemapChart";
            WaterfallChart: "WaterfallChart";
        }>;
        part: z.ZodOptional<z.ZodEnum<{
            edges: "edges";
            nodes: "nodes";
            trend: "trend";
        }>>;
        title: z.ZodNullable<z.ZodString>;
        line: z.ZodNullable<z.ZodNumber>;
        encoding: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>, z.ZodBoolean]>>>;
        columns: z.ZodArray<z.ZodString>;
        rowCount: z.ZodNumber;
        rows: z.ZodArray<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodNull]>>>;
    }, z.core.$strip>>;
    rowsTruncated: z.ZodBoolean;
    nextRowOffset: z.ZodNullable<z.ZodNumber>;
    source: z.ZodOptional<z.ZodString>;
    legacyPayload: z.ZodOptional<z.ZodUnknown>;
}, z.core.$strip>;
export type GetArtifactDatasetsOutput = z.infer<typeof GetArtifactDatasetsOutputSchema>;
export declare const DownloadArtifactDatasetsInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    ref: z.ZodString;
    format: z.ZodDefault<z.ZodEnum<{
        csv: "csv";
        json: "json";
        mdx: "mdx";
    }>>;
    dataset: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    raw: z.ZodDefault<z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>>;
}, z.core.$strip>;
export type DownloadArtifactDatasetsInput = z.infer<typeof DownloadArtifactDatasetsInputSchema>;
export declare const DownloadArtifactDatasetsOutputSchema: z.ZodObject<{
    filename: z.ZodString;
    contentType: z.ZodEnum<{
        "application/json; charset=utf-8": "application/json; charset=utf-8";
        "text/csv; charset=utf-8": "text/csv; charset=utf-8";
        "text/markdown; charset=utf-8": "text/markdown; charset=utf-8";
    }>;
    content: z.ZodString;
}, z.core.$strip>;
export type DownloadArtifactDatasetsOutput = z.infer<typeof DownloadArtifactDatasetsOutputSchema>;
export declare const artifactsDatasetsGet: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    ref: z.ZodString;
    dataset: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    rowOffset: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    rowLimit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    includeSource: z.ZodDefault<z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>>;
}, z.core.$strip>, z.ZodObject<{
    ref: z.ZodString;
    kind: z.ZodEnum<{
        mdx: "mdx";
    }>;
    title: z.ZodNullable<z.ZodString>;
    displayMode: z.ZodNullable<z.ZodEnum<{
        inline: "inline";
        page: "page";
    }>>;
    pageId: z.ZodNullable<z.ZodString>;
    legacy: z.ZodBoolean;
    threadId: z.ZodNullable<z.ZodString>;
    messageId: z.ZodNullable<z.ZodString>;
    issueId: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodString;
    datasets: z.ZodArray<z.ZodObject<{
        id: z.ZodNumber;
        component: z.ZodEnum<{
            Chart: "Chart";
            FlameChart: "FlameChart";
            GraphChart: "GraphChart";
            Heatmap: "Heatmap";
            Metric: "Metric";
            PieChart: "PieChart";
            ServiceHealth: "ServiceHealth";
            Table: "Table";
            TreemapChart: "TreemapChart";
            WaterfallChart: "WaterfallChart";
        }>;
        part: z.ZodOptional<z.ZodEnum<{
            edges: "edges";
            nodes: "nodes";
            trend: "trend";
        }>>;
        title: z.ZodNullable<z.ZodString>;
        line: z.ZodNullable<z.ZodNumber>;
        encoding: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>, z.ZodBoolean]>>>;
        columns: z.ZodArray<z.ZodString>;
        rowCount: z.ZodNumber;
        rows: z.ZodArray<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodNull]>>>;
    }, z.core.$strip>>;
    rowsTruncated: z.ZodBoolean;
    nextRowOffset: z.ZodNullable<z.ZodNumber>;
    source: z.ZodOptional<z.ZodString>;
    legacyPayload: z.ZodOptional<z.ZodUnknown>;
}, z.core.$strip>, "api">;
export declare const artifactsDatasetsDownload: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    ref: z.ZodString;
    format: z.ZodDefault<z.ZodEnum<{
        csv: "csv";
        json: "json";
        mdx: "mdx";
    }>>;
    dataset: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    raw: z.ZodDefault<z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>>;
}, z.core.$strip>, z.ZodObject<{
    filename: z.ZodString;
    contentType: z.ZodEnum<{
        "application/json; charset=utf-8": "application/json; charset=utf-8";
        "text/csv; charset=utf-8": "text/csv; charset=utf-8";
        "text/markdown; charset=utf-8": "text/markdown; charset=utf-8";
    }>;
    content: z.ZodString;
}, z.core.$strip>, "api">;
