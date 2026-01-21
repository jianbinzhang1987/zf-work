import { Match, Show, Switch } from "solid-js";

import { X } from "lucide-solid";

import Button from "./button";
import TextInput from "./text-input";

export type ResetModalProps = {
  open: boolean;
  mode: "onboarding" | "all";
  text: string;
  busy: boolean;
  canReset: boolean;
  hasActiveRuns: boolean;
  onClose: () => void;
  onConfirm: () => void;
  onTextChange: (value: string) => void;
  t: any;
};

export default function ResetModal(props: ResetModalProps) {
  return (
    <Show when={props.open}>
      <div class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="bg-zinc-900 border border-zinc-800/70 w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden">
          <div class="p-6">
            <div class="flex items-start justify-between gap-4">
              <div>
                <h3 class="text-lg font-semibold text-white">
                  <Switch>
                    <Match when={props.mode === "onboarding"}>{props.t("settings.reset_onboarding")}</Match>
                    <Match when={true}>{props.t("settings.reset_app_data")}</Match>
                  </Switch>
                </h3>
                <p class="text-sm text-zinc-400 mt-1">
                  {props.t("settings.reset.confirm_type", { word: "RESET" })} {props.t("settings.reset.restart_hint")}
                </p>
              </div>
              <Button
                variant="ghost"
                class="!p-2 rounded-full"
                onClick={props.onClose}
                disabled={props.busy}
              >
                <X size={16} />
              </Button>
            </div>

            <div class="mt-6 space-y-4">
              <div class="rounded-xl bg-black/20 border border-zinc-800 p-3 text-xs text-zinc-400">
                <Switch>
                  <Match when={props.mode === "onboarding"}>
                    {props.t("settings.reset.onboarding_desc")}
                  </Match>
                  <Match when={true}>{props.t("settings.reset.app_data_desc")}</Match>
                </Switch>
              </div>

              <Show when={props.hasActiveRuns}>
                <div class="text-xs text-red-300">{props.t("settings.reset.stop_active_runs")}</div>
              </Show>

              <TextInput
                label={props.t("common.confirmation")}
                placeholder={props.t("settings.reset.placeholder", { word: "RESET" })}
                value={props.text}
                onInput={(e) => props.onTextChange(e.currentTarget.value)}
                disabled={props.busy}
              />
            </div>

            <div class="mt-6 flex justify-end gap-2">
              <Button variant="outline" onClick={props.onClose} disabled={props.busy}>
                {props.t("common.cancel")}
              </Button>
              <Button variant="danger" onClick={props.onConfirm} disabled={!props.canReset}>
                {props.t("settings.reset.reset_restart")}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Show>
  );
}
