/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Recipe, WorkoutPlan } from '../types';

export interface SharedPayload {
  type: 'recipe' | 'workout';
  version: '1.0';
  data: any;
  createdOn: string;
}

/**
 * Serializes custom recipes or workout plans to a compact, URL-safe Base64 string payload.
 */
export function serializePayload(type: 'recipe' | 'workout', data: Recipe | WorkoutPlan): string {
  try {
    const payload: SharedPayload = {
      type,
      version: '1.0',
      data,
      createdOn: new Date().toISOString()
    };
    const jsonStr = JSON.stringify(payload);
    // Use encodeURIComponent to support non-ASCII letters safely before packing
    const encoded = btoa(encodeURIComponent(jsonStr));
    return `PLANTPOWER_${type.toUpperCase()}_v1:${encoded}`;
  } catch (err) {
    console.error('Failed to serialize payload', err);
    throw new Error('Serialization failed');
  }
}

/**
 * Deserializes an imported string payload back into the original recipe or workout plan object.
 */
export function deserializePayload(payloadStr: string): SharedPayload {
  try {
    const trimmed = payloadStr.trim();
    if (!trimmed.startsWith('PLANTPOWER_')) {
      throw new Error('Invalid signature. Payloads must start with PLANTPOWER_');
    }

    const firstColon = trimmed.indexOf(':');
    if (firstColon === -1) {
      throw new Error('Structure malformed.');
    }

    const payloadBase64 = trimmed.substring(firstColon + 1);
    const decodedJson = decodeURIComponent(atob(payloadBase64));
    const parsed = JSON.parse(decodedJson) as SharedPayload;

    if (parsed.version !== '1.0' || !parsed.type || !parsed.data) {
      throw new Error('Incompatible format or version mismatch.');
    }

    return parsed;
  } catch (err) {
    console.error('Failed to deserialize payload', err);
    throw new Error('Invalid scan string. Please verify the code and try again.');
  }
}
