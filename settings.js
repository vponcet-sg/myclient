/**
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */

// This file emulates the process object in node.
// rename this file to settings.js before running this test sample
import { ConnectionSettings } from '@microsoft/agents-copilotstudio-client'

// Flag to enable debug mode, which will store the debug information in localStorage.
// Copilot Studio Client uses the "debug" library for logging (https://github.com/debug-js/debug?tab=readme-ov-file#browser-support).
window.localStorage.debug = 'copilot-studio-client'

export const settings = new ConnectionSettings({
  // App ID of the App Registration used to log in, this should be in the same tenant as the Copilot.
  appClientId: '79e764cd-71d6-4553-bbb5-bdb800ff1ffe',
  // Tenant ID of the App Registration used to log in, this should be in the same tenant as the Copilot.
  tenantId: '6dd6fa5b-a72c-45d2-a7c4-a4f3abb78a96',
  // Authority endpoint for the Azure AD login. Default is 'https://login.microsoftonline.com'.
  authority: '',
  // Environment ID of the environment with the Copilot Studio App.
  environmentId: '2f60e422-1e99-e655-b11a-bef5bdc7a918',
  // Schema Name of the Copilot to use.
  agentIdentifier: 'copilots_header_ba20b',  // PowerPlatformCloud enum key.
  cloud: undefined,
  // Power Platform API endpoint to use if Cloud is configured as "Other".
  customPowerPlatformCloud: undefined,
  // AgentType enum key.
  copilotAgentType: undefined,
  // URL used to connect to the Copilot Studio service.
  directConnectUrl: undefined,
  // Flag to use the "x-ms-d2e-experimental" header URL on subsequent calls to the Copilot Studio service.
  useExperimentalEndpoint: false
})
