import type { IconDefinition } from "../types";
import { createTechIcons, type TechIconSpec } from "./tech-builder";

const DATA_ENG_SPECS: readonly TechIconSpec[] = [
  {
    name: "spark",
    label: "Spark",
    category: "data-engineering",
    tags: ["apache-spark", "pyspark", "distributed", "etl"],
    aliases: ["apache-spark"],
    brandColor: "#e25a1c",
    outline: [
      { tag: "path", attrs: { d: "m12 3 2.4 6.2 6.1 2.3-6.1 2.3L12 20l-2.4-6.2L3.5 11.5l6.1-2.3L12 3z" } },
    ],
  },
  {
    name: "prefect",
    label: "Prefect",
    category: "data-engineering",
    tags: ["workflows", "python", "orchestration", "pipelines"],
    aliases: ["prefect-io"],
    brandColor: "#0753f5",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "m6.5 6.5 5.5-2.8 5.5 2.8v4.8L12 14l-5.5-2.7V6.5z" } },
      { tag: "path", attrs: { d: "M6.5 15 12 17.8 17.5 15M12 14v6.5" } },
    ],
  },
  {
    name: "dbt",
    label: "dbt",
    category: "data-engineering",
    tags: ["analytics-engineering", "sql", "models", "transform"],
    aliases: ["dbt-core"],
    brandColor: "#ff694b",
    outline: [
      { tag: "path", attrs: { d: "M4.5 4.5H10l2 3.8 2-3.8h5.5L15.8 12l3.7 7.5H14l-2-3.8-2 3.8H4.5L8.2 12 4.5 4.5z" } },
    ],
  },
  {
    name: "meltano",
    label: "Meltano",
    category: "data-engineering",
    tags: ["singer", "elt", "pipelines", "open-source"],
    aliases: ["meltano-elt"],
    brandColor: "#7c3aed",
    secondaryColor: "#a855f7",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M4.5 17V7l4.3 6.8L12 9l3.2 4.8L19.5 7v10" } },
    ],
  },
  {
    name: "fivetran",
    label: "Fivetran",
    category: "data-engineering",
    tags: ["elt", "replication", "warehouse", "sync"],
    aliases: ["fivetran-elt"],
    brandColor: "#0073ff",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M5 8h10M7.5 12h9.5M9.5 16H19M5 12h.01M18.5 8h.01M5 16h.01" } },
    ],
  },
  {
    name: "delta-lake",
    label: "Delta Lake",
    category: "data-engineering",
    tags: ["lakehouse", "acid", "parquet", "databricks"],
    aliases: ["deltalake"],
    brandColor: "#00add4",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M12 4.5 4 19h16L12 4.5z" } },
      { tag: "path", attrs: { d: "M12 10.5 7.8 18h8.4L12 10.5z" } },
    ],
  },
  {
    name: "apache-iceberg",
    label: "Iceberg",
    category: "data-engineering",
    tags: ["iceberg", "table-format", "lakehouse", "parquet"],
    aliases: ["iceberg"],
    brandColor: "#38bdf8",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "m4.5 12 4.8-6.5 3.7 3.8 2.8-2.8 3.7 5.5h-15z" } },
      { tag: "path", attrs: { d: "m5.5 15 3.8 4.5 2.8-2.8 3.6 3.8 2.8-5.5" } },
    ],
  },
  {
    name: "presto",
    label: "Presto",
    category: "data-engineering",
    tags: ["prestodb", "sql", "meta", "distributed"],
    aliases: ["prestodb"],
    brandColor: "#5890ff",
    filledMode: "bold",
    outline: [
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 8.5 } },
      { tag: "path", attrs: { d: "m10 8.5 5.5 3.5-5.5 3.5V8.5z" } },
    ],
  },
  {
    name: "snowflake",
    label: "Snowflake",
    category: "data-engineering",
    tags: ["data-warehouse", "cloud-sql", "analytics"],
    aliases: ["snowflake-db"],
    brandColor: "#29b5e8",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M12 3.5v17M4.8 7.5l14.4 9M19.2 7.5l-14.4 9" } },
      { tag: "path", attrs: { d: "M9.8 5.2 12 7.2l2.2-2M9.8 18.8 12 16.8l2.2 2" } },
    ],
  },
  {
    name: "databricks",
    label: "Databricks",
    category: "data-engineering",
    tags: ["lakehouse", "spark", "mlflow", "delta"],
    aliases: ["databricks-lakehouse"],
    brandColor: "#ff3621",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M12 3.5 4.5 7.8 12 12l7.5-4.2L12 3.5z" } },
      { tag: "path", attrs: { d: "m4.5 12 7.5 4.2 7.5-4.2M4.5 16.2 12 20.5l7.5-4.3" } },
    ],
  },
  {
    name: "metabase",
    label: "Metabase",
    category: "data-engineering",
    tags: ["bi", "analytics", "dashboards", "sql"],
    aliases: ["metabase-bi"],
    brandColor: "#509ee3",
    filledMode: "solid",
    outline: [
      { tag: "circle", attrs: { cx: 12, cy: 6.5, r: 1.5 } },
      { tag: "circle", attrs: { cx: 6.5, cy: 12, r: 1.5 } },
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 1.5 } },
      { tag: "circle", attrs: { cx: 17.5, cy: 12, r: 1.5 } },
      { tag: "circle", attrs: { cx: 6.5, cy: 17.5, r: 1.5 } },
      { tag: "circle", attrs: { cx: 17.5, cy: 17.5, r: 1.5 } },
    ],
  },
];

export const TECH_DATA_ENG_ICONS: IconDefinition[] = createTechIcons(DATA_ENG_SPECS);
