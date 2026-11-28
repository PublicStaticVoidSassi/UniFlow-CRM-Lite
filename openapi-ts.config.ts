import { defineConfig } from "@hey-api/openapi-ts";

export default defineConfig({
  input: "https://localhost:44308/swagger/v1/swagger.json",
  output: {
    path: "src/_api",
    // importFileExtension: '.ts',
    clean: true,
  },
  plugins: [
    {
      name: "@hey-api/typescript",
      enums: "typescript",
      definitions: {
        // Strips `UniFlowCrm<ModuleName>` (e.g., `UniFlowCrmCallsCreateUpdateCallDto` -> `CreateUpdateCallDto`)
        // Also cleans ABP generic wrappers like `VoloAbpApplicationDtosPagedResultDto1...` -> `PagedResultDtoOf...`
        name: (name) =>
          name
            .replace(
              /^VoloAbpApplicationDtosPagedResultDto1/,
              "PagedResultDtoOf",
            )
            .replace(/^VoloAbpApplicationDtosListResultDto1/, "ListResultDtoOf")
            .replace(/^UniFlowCrm[A-Z][a-z0-9]*/, ""),
      },
    },
    {
      name: "@hey-api/client-axios",
      runtimeConfigPath: "./src/hey-api.ts",
    },
    {
      name: "@hey-api/sdk",
      // responseStyle: 'data',
      paramsStructure: "flat",
      operations: {
        strategy: "byTags",
        containerName: "{{name}}Service",
        methodName: (name) => {
          let cleaned = name.replace(
            /^(get|post|put|delete|patch)ApiApp[A-Z][a-z0-9]*/,
            "$1",
          );

          const customActionMatch = cleaned.match(
            /^(?:get|post|put|delete|patch)ById([A-Z].*)$/,
          );
          if (customActionMatch) {
            const action = customActionMatch[1]!;
            return action.charAt(0).toLowerCase() + action.slice(1);
          }

          const abpCrudMap: Record<string, string> = {
            get: "getList",
            getById: "get",
            post: "create",
            putById: "update",
            deleteById: "delete",
          };

          return abpCrudMap[cleaned] ?? cleaned;
        },
      },
    },
  ],
});
