import type { StructureResolver } from "sanity/structure";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { BasketIcon } from "@sanity/icons/Basket";
import { RocketIcon } from "@sanity/icons/Rocket";
import { LockIcon } from "@sanity/icons/Lock";
import { CommentIcon } from "@sanity/icons/Comment";
import { JoystickIcon } from "@sanity/icons/Joystick";
import { StarIcon } from "@sanity/icons/Star";

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.documentTypeListItem("project").title("Projects").icon(RocketIcon),
      S.documentTypeListItem("shopifyProject")
        .title("Shopify Work")
        .icon(BasketIcon),
      S.documentTypeListItem("post").title("Blogs").icon(DocumentTextIcon),
      S.documentTypeListItem("review").title("Client Reviews").icon(CommentIcon),
      S.documentTypeListItem("secret").title("Secrets").icon(LockIcon),
      S.divider(),
      S.listItem()
        .title("Recommendations")
        .icon(StarIcon)
        .child(
          S.list()
            .title("Recommendations")
            .items([
              S.documentTypeListItem("game").title("Games").icon(JoystickIcon),
            ]),
        ),
      // Automatically surface any other future document types at the root level
      ...S.documentTypeListItems().filter(
        (listItem) =>
          ![
            "project",
            "shopifyProject",
            "post",
            "review",
            "secret",
            "game",
          ].includes(listItem.getId() || ""),
      ),
    ]);
