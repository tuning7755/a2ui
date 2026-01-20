/*
 Copyright 2025 Google LLC

 Licensed under the Apache License, Version 2.0 (the "License");
 you may not use this file except in compliance with the License.
 You may obtain a copy of the License at

      https://www.apache.org/licenses/LICENSE-2.0

 Unless required by applicable law or agreed to in writing, software
 distributed under the License is distributed on an "AS IS" BASIS,
 WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 See the License for the specific language governing permissions and
 limitations under the License.
 */

export * as Events from "./events/events.js";
export * as Types from "@a2ui/core";
import { Primitives as CorePrimitives } from "@a2ui/core";
export { CorePrimitives as Primitives };
// export * as Styles from "./styles/index.js";
import { Styles as CoreStyles } from "@a2ui/core";
export { CoreStyles as Styles };

import * as Core from "@a2ui/core";
import { create as createSignalA2uiMessageProcessor } from "./data/signal-model-processor.js";
import { A2uiMessageProcessor, Schemas as CoreSchemas } from "@a2ui/core";

export const Data = {
  createSignalA2uiMessageProcessor,
  A2uiMessageProcessor,
  Guards: Core,
};

export const Schemas = CoreSchemas;
