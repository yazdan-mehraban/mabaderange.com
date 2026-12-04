"use client";

import Image from "next/image";
import type { MediaAsset } from "@prisma/client";
import { ActionForm } from "@/components/admin/ActionForm";
import { deleteMediaAction, updateMediaAltAction } from "@/server/actions/media";

export function MediaAssetCard({ asset }: { asset: MediaAsset }) {
  const isImage = asset.mimeType.startsWith("image/");

  return (
    <li className="space-y-3 rounded-[1.2rem] border border-border bg-surface p-4">
      <MediaPreview asset={asset} isImage={isImage} />
      <p className="truncate text-xs text-muted" dir="ltr" title={asset.url}>
        {asset.originalName}
      </p>
      <ActionForm action={updateMediaAltAction} className="space-y-2" submitLabel="ذخیره alt">
        <input type="hidden" name="id" value={asset.id} />
        <input type="text" name="alt" defaultValue={asset.alt} placeholder="متن جایگزین" className="field text-sm" />
      </ActionForm>
      <form action={deleteMediaAction}>
        <input type="hidden" name="id" value={asset.id} />
        <button type="submit" className="btn btn-secondary text-sm text-terracotta">
          حذف
        </button>
      </form>
    </li>
  );
}

function MediaPreview({ asset, isImage }: { asset: MediaAsset; isImage: boolean }) {
  if (isImage) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-xl bg-beige/40">
        <Image src={asset.url} alt={asset.alt || asset.originalName} fill className="object-cover" sizes="240px" />
      </div>
    );
  }
  return (
    <div className="flex aspect-video items-center justify-center rounded-xl bg-beige/40 text-sm text-muted">
      {asset.mimeType}
    </div>
  );
}