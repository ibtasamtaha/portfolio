"use client";

import { useSyncExternalStore } from "react";
import { GitHubCalendar } from "react-github-calendar";
import { FaGithub } from "react-icons/fa";
import { HiOutlineExternalLink } from "react-icons/hi";
import SpotlightCard from "./SpotlightCard";

const emptySubscribe = () => () => {};

export default function GithubCalendarWidget({ username = "ibtasamtaha" }) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const theme = {
    light: ["#18181b", "#0e7490", "#0891b2", "#06b6d4", "#22d3ee"],
    dark: ["#18181b", "#083344", "#0e7490", "#06b6d4", "#22d3ee"],
  };

  return (
    <div className="mx-auto mt-8 max-w-5xl">
      <SpotlightCard className="p-6 sm:p-7">
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-white/8 pb-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#18181b] text-zinc-100">
              <FaGithub size={19} />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-white">
                GitHub Contributions
              </h3>
              <p className="font-mono text-xs text-zinc-500">
                @{username} · Last 12 months
              </p>
            </div>
          </div>

          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-white/10 bg-[#18181b] px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
          >
            View Profile
            <HiOutlineExternalLink size={13} />
          </a>
        </div>

        <div className="custom-scrollbar flex min-h-[140px] items-center justify-center overflow-x-auto py-1">
          {mounted ? (
            <GitHubCalendar
              username={username}
              blockSize={12}
              blockMargin={4}
              fontSize={12}
              colorScheme="dark"
              theme={theme}
              labels={{
                totalCount: "{{count}} contributions in the last year",
              }}
            />
          ) : (
            <p className="font-mono text-xs text-zinc-500">
              Loading contribution activity...
            </p>
          )}
        </div>
      </SpotlightCard>
    </div>
  );
}
