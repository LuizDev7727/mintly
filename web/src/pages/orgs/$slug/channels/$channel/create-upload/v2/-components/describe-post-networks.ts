import dayjs from "dayjs";
import {
  NETWORK_LABEL,
  NETWORK_PROVIDERS,
  type PostDraft,
} from "./create-posts-types";

export function getPostNetworkNames(post: PostDraft) {
  return NETWORK_PROVIDERS.filter((provider) => post.networks[provider]).map(
    (provider) => NETWORK_LABEL[provider],
  );
}

export function formatPostSchedule(post: PostDraft) {
  if (!post.scheduleDate) {
    return null;
  }

  return `${dayjs(post.scheduleDate).format("MMM D")}, ${post.scheduleTime}`;
}

// O que falta para o post poder ser agendado; nulo quando está pronto.
export function getPostProblem(post: PostDraft) {
  if (post.files.length === 0) {
    return "Add a file to schedule this post";
  }

  if (post.title.trim().length === 0) {
    return "Add a title to schedule this post";
  }

  if (getPostNetworkNames(post).length === 0) {
    return "Pick a network to schedule this post";
  }

  return null;
}
