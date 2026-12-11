import { type SchemaTypeDefinition } from "sanity";
import { postType } from "./postType";
import { projectType } from "./projectType";
import { shopifyProjectType } from "./shopifyProjectType";
import { gameType } from "./gameType";
import { reviewType } from "./reviewType";
import { secretType } from "./secretType";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    postType,
    projectType,
    shopifyProjectType,
    gameType,
    reviewType,
    secretType,
  ],
};
