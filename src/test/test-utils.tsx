import React from "react";
import { render, type RenderOptions } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AbilityProvider as CaslAbilityProvider } from "@casl/react";
import { createAppAbility, type AppAbility, type CaslRule } from "@/lib/ability";

interface RenderWithProvidersOptions extends Omit<RenderOptions, "wrapper"> {
  rules?: CaslRule[];
  ability?: AppAbility;
}

export function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        gcTime: 0,
      },
      mutations: {
        retry: false,
      },
    },
  });
}

export function renderWithProviders(
  ui: React.ReactElement,
  {
    rules = [{ action: "manage", subject: "all" }],
    ability,
    ...options
  }: RenderWithProvidersOptions = {},
) {
  const queryClient = createTestQueryClient();
  const resolvedAbility = ability ?? createAppAbility(rules);

  function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>
        <CaslAbilityProvider value={resolvedAbility}>
          {children}
        </CaslAbilityProvider>
      </QueryClientProvider>
    );
  }

  return {
    queryClient,
    ability: resolvedAbility,
    ...render(ui, { wrapper: Wrapper, ...options }),
  };
}
