import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { createEmptyPost } from "./create-empty-post";
import type {
  NetworkProvider,
  PostDraft,
  PostDraftPatch,
  PostFile,
} from "./create-posts-types";
import { isSupportedPostFile } from "./post-file-types";
import { readMediaInfo } from "./read-media-info";

export function useCreatePostsWorkspace() {
  const [posts, setPosts] = useState<PostDraft[]>(() => [createEmptyPost()]);
  const [selectedPostId, setSelectedPostId] = useState(() => posts[0].id);
  const [activeNetwork, setActiveNetwork] =
    useState<NetworkProvider>("INSTAGRAM");

  // Os arquivos só existem no navegador: as URLs de pré-visualização são
  // liberadas quando o arquivo sai da lista ou a página fecha.
  const previewUrls = useRef(new Set<string>());

  useEffect(() => {
    const urls = previewUrls.current;
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  const selectedPost =
    posts.find((post) => post.id === selectedPostId) ?? posts[0];

  function releaseFile(file: PostFile) {
    URL.revokeObjectURL(file.previewUrl);
    previewUrls.current.delete(file.previewUrl);
  }

  function updatePost(postId: string, patch: PostDraftPatch) {
    setPosts((current) =>
      current.map((post) => (post.id === postId ? { ...post, ...patch } : post)),
    );
  }

  function updatePostFiles(
    postId: string,
    update: (files: PostFile[]) => PostFile[],
  ) {
    setPosts((current) =>
      current.map((post) => {
        if (post.id !== postId) {
          return post;
        }

        const files = update(post.files);
        const stillSelected = files.some(
          (file) => file.id === post.selectedFileId,
        );

        return {
          ...post,
          files,
          selectedFileId: stillSelected
            ? post.selectedFileId
            : (files[0]?.id ?? null),
        };
      }),
    );
  }

  function addPost() {
    const post = createEmptyPost();
    setPosts((current) => [...current, post]);
    setSelectedPostId(post.id);
  }

  function removePost(postId: string) {
    posts.find((item) => item.id === postId)?.files.forEach(releaseFile);

    const remaining = posts.filter((item) => item.id !== postId);
    const next = remaining.length > 0 ? remaining : [createEmptyPost()];

    setPosts(next);

    if (postId === selectedPostId) {
      setSelectedPostId(next[0].id);
    }
  }

  async function addFiles(postId: string, fileList: FileList | File[]) {
    const files = Array.from(fileList);
    const supported = files.filter(isSupportedPostFile);
    const skippedCount = files.length - supported.length;

    if (skippedCount > 0) {
      toast.error(
        `${skippedCount} ${skippedCount === 1 ? "file was" : "files were"} skipped: only MP4, JPG, PNG and WebP are supported.`,
      );
    }

    const newFiles = await Promise.all(
      supported.map(async (file): Promise<PostFile> => {
        const previewUrl = URL.createObjectURL(file);
        previewUrls.current.add(previewUrl);

        const info = await readMediaInfo(file, previewUrl);

        return {
          id: crypto.randomUUID(),
          name: file.name,
          size: file.size,
          kind: file.type.startsWith("image/") ? "image" : "video",
          previewUrl,
          ...info,
        };
      }),
    );

    if (newFiles.length === 0) {
      return;
    }

    updatePostFiles(postId, (current) => [...current, ...newFiles]);
  }

  function removeFile(postId: string, fileId: string) {
    const file = posts
      .find((post) => post.id === postId)
      ?.files.find((item) => item.id === fileId);

    if (file) {
      releaseFile(file);
    }

    updatePostFiles(postId, (files) => files.filter((item) => item.id !== fileId));
  }

  function removeAllFiles(postId: string) {
    posts.find((post) => post.id === postId)?.files.forEach(releaseFile);
    updatePostFiles(postId, () => []);
  }

  function reorderFiles(postId: string, orderedIds: string[]) {
    updatePostFiles(postId, (files) =>
      orderedIds
        .map((id) => files.find((file) => file.id === id))
        .filter((file): file is PostFile => file !== undefined),
    );
  }

  function selectFile(postId: string, fileId: string) {
    updatePost(postId, { selectedFileId: fileId });
  }

  function toggleNetwork(
    postId: string,
    provider: NetworkProvider,
    enabled: boolean,
  ) {
    setPosts((current) =>
      current.map((post) =>
        post.id === postId
          ? { ...post, networks: { ...post.networks, [provider]: enabled } }
          : post,
      ),
    );
  }

  // Abrir a aba de uma rede conectada também a liga: a aba ativa é sempre uma das redes do post.
  function selectNetwork(provider: NetworkProvider, isConnected: boolean) {
    setActiveNetwork(provider);

    if (isConnected) {
      toggleNetwork(selectedPost.id, provider, true);
    }
  }

  return {
    posts,
    selectedPost,
    activeNetwork,
    selectPost: setSelectedPostId,
    selectNetwork,
    addPost,
    removePost,
    updatePost,
    addFiles,
    removeFile,
    removeAllFiles,
    reorderFiles,
    selectFile,
    toggleNetwork,
  };
}
