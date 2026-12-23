import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { Integration } from "@/types/integration";
import { useState } from "react";
import { toast } from "sonner";
import { CreatePostsFooter } from "./create-posts-footer";
import { NetworkTabs } from "./network-tabs";
import { PostFilesPanel } from "./post-files-panel";
import { PostFormPanel } from "./post-form-panel";
import { PostPreviewPanel } from "./post-preview-panel";
import { PostsPanel } from "./posts-panel";
import { useCreatePostsWorkspace } from "./use-create-posts-workspace";

type CreatePostsWorkspaceProps = {
  integrations: Integration[];
};

const UI_ONLY_MESSAGE =
  "Saving and scheduling aren't connected yet: this screen only shows how it will look.";

export function CreatePostsWorkspace({ integrations }: CreatePostsWorkspaceProps) {
  const workspace = useCreatePostsWorkspace();
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const { selectedPost, activeNetwork } = workspace;
  const integration = integrations.find((item) => item.provider === activeNetwork);

  const preview = (
    <PostPreviewPanel
      post={selectedPost}
      activeNetwork={activeNetwork}
      integration={integration}
    />
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Create posts</h1>
          <p className="text-sm text-muted-foreground">
            A post can hold several files. Set up each one for every network.
          </p>
        </div>
        <NetworkTabs
          active={activeNetwork}
          networks={selectedPost.networks}
          onSelect={(provider) =>
            workspace.selectNetwork(
              provider,
              integrations.some((item) => item.provider === provider),
            )
          }
        />
      </header>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,22rem)_minmax(0,1fr)_minmax(0,24rem)]">
        <section className="space-y-6 rounded-2xl border p-5">
          <PostsPanel
            posts={workspace.posts}
            selectedPostId={selectedPost.id}
            onSelect={workspace.selectPost}
            onRemove={workspace.removePost}
            onAdd={workspace.addPost}
          />
          <PostFilesPanel
            files={selectedPost.files}
            selectedFileId={selectedPost.selectedFileId}
            onAddFiles={(files) => workspace.addFiles(selectedPost.id, files)}
            onSelectFile={(fileId) => workspace.selectFile(selectedPost.id, fileId)}
            onRemoveFile={(fileId) => workspace.removeFile(selectedPost.id, fileId)}
            onRemoveAll={() => workspace.removeAllFiles(selectedPost.id)}
            onReorder={(orderedIds) => workspace.reorderFiles(selectedPost.id, orderedIds)}
          />
        </section>

        <section className="space-y-6 rounded-2xl border p-5">
          <PostFormPanel
            post={selectedPost}
            activeNetwork={activeNetwork}
            integrations={integrations}
            onChange={(patch) => workspace.updatePost(selectedPost.id, patch)}
            onToggleNetwork={(provider, enabled) =>
              workspace.toggleNetwork(selectedPost.id, provider, enabled)
            }
          />
          <CreatePostsFooter
            posts={workspace.posts}
            onPreview={() => setIsPreviewOpen(true)}
            onSaveDraft={() => toast.info(UI_ONLY_MESSAGE)}
            onSchedule={() => toast.info(UI_ONLY_MESSAGE)}
          />
        </section>

        <section className="hidden rounded-2xl border p-5 xl:block">{preview}</section>
      </div>

      <Sheet open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <SheetContent side="right" className="w-full gap-0 sm:max-w-md xl:hidden">
          <SheetHeader className="sr-only">
            <SheetTitle>Content preview</SheetTitle>
          </SheetHeader>
          <div className="h-full p-5">{preview}</div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
