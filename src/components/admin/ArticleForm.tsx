"use client";

import type { Article, Category } from "@prisma/client";
import { ActionForm } from "@/components/admin/ActionForm";
import { PublishStatusSelect } from "@/components/admin/PublishStatusSelect";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import type { ActionState } from "@/lib/auth/guard";
import {
  createArticleAction,
  updateArticleAction,
} from "@/server/actions/articles";

export function ArticleForm({
  article,
  categories,
}: {
  article?: Article;
  categories: Category[];
}) {
  const action = (article ? updateArticleAction : createArticleAction) as (
    prev: ActionState,
    formData: FormData,
  ) => Promise<ActionState>;

  return (
    <ActionForm action={action}>
      {article ? <input type="hidden" name="id" value={article.id} /> : null}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="title">
            عنوان
          </label>
          <input
            id="title"
            name="title"
            required
            defaultValue={article?.title}
            className="field"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="slug">
            نامک
          </label>
          <input
            id="slug"
            name="slug"
            defaultValue={article?.slug}
            className="field"
            dir="ltr"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="categoryId">
            دسته
          </label>
          <select
            id="categoryId"
            name="categoryId"
            className="field"
            defaultValue={article?.categoryId || ""}
          >
            <option value="">— بدون دسته —</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <PublishStatusSelect defaultValue={article?.status || "draft"} />
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="authorName">
            نام نویسنده
          </label>
          <input
            id="authorName"
            name="authorName"
            defaultValue={article?.authorName || ""}
            className="field"
          />
        </div>
        <div>
          <label
            className="mb-1.5 block text-sm font-semibold"
            htmlFor="featuredImageUrl"
          >
            تصویر شاخص
          </label>
          <input
            id="featuredImageUrl"
            name="featuredImageUrl"
            defaultValue={article?.featuredImageUrl || ""}
            className="field"
            dir="ltr"
          />
        </div>
        <div>
          <label
            className="mb-1.5 block text-sm font-semibold"
            htmlFor="featuredImageAlt"
          >
            alt تصویر
          </label>
          <input
            id="featuredImageAlt"
            name="featuredImageAlt"
            defaultValue={article?.featuredImageAlt || ""}
            className="field"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor="seoTitle">
            عنوان سئو
          </label>
          <input
            id="seoTitle"
            name="seoTitle"
            defaultValue={article?.seoTitle || ""}
            className="field"
          />
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-semibold" htmlFor="excerpt">
          خلاصه
        </label>
        <textarea
          id="excerpt"
          name="excerpt"
          rows={3}
          defaultValue={article?.excerpt || ""}
          className="field resize-y"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-semibold" htmlFor="seoDescription">
          توضیح سئو
        </label>
        <textarea
          id="seoDescription"
          name="seoDescription"
          rows={2}
          defaultValue={article?.seoDescription || ""}
          className="field resize-y"
        />
      </div>
      <RichTextEditor name="contentHtml" defaultHtml={article?.contentHtml || ""} />
      <label className="inline-flex items-center gap-2 text-sm">
        <input type="checkbox" name="isFeatured" defaultChecked={article?.isFeatured ?? false} />
        مقاله ویژه
      </label>
    </ActionForm>
  );
}
