"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActivityType = exports.BlockType = exports.Role = void 0;
var Role;
(function (Role) {
    Role["OWNER"] = "OWNER";
    Role["EDITOR"] = "EDITOR";
    Role["VIEWER"] = "VIEWER";
})(Role || (exports.Role = Role = {}));
var BlockType;
(function (BlockType) {
    BlockType["PARAGRAPH"] = "paragraph";
    BlockType["HEADING_1"] = "heading1";
    BlockType["HEADING_2"] = "heading2";
    BlockType["HEADING_3"] = "heading3";
    BlockType["BULLETED_LIST"] = "bulletedList";
    BlockType["NUMBERED_LIST"] = "numberedList";
    BlockType["TODO"] = "todo";
    BlockType["CODE"] = "code";
    BlockType["QUOTE"] = "quote";
    BlockType["DIVIDER"] = "divider";
    BlockType["IMAGE"] = "image";
})(BlockType || (exports.BlockType = BlockType = {}));
var ActivityType;
(function (ActivityType) {
    ActivityType["DOCUMENT_CREATED"] = "DOCUMENT_CREATED";
    ActivityType["DOCUMENT_EDITED"] = "DOCUMENT_EDITED";
    ActivityType["DOCUMENT_COMMENTED"] = "DOCUMENT_COMMENTED";
    ActivityType["MEMBER_JOINED"] = "MEMBER_JOINED";
})(ActivityType || (exports.ActivityType = ActivityType = {}));
//# sourceMappingURL=index.js.map