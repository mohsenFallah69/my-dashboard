"use client"

import { createColumnHelper } from "@tanstack/react-table"

import { type DataTableFeatures } from "@/components/Table/data-table-features"
import type { Post } from "@/api/types"

const columnHelper = createColumnHelper<DataTableFeatures, Post>()

export const postColumns = columnHelper.columns([
    columnHelper.accessor("id", {
        header: "Id",
        enableColumnFilter: false
    }),
    columnHelper.accessor("userId", {
        header: "UserId",
        enableColumnFilter: false
    }),
    columnHelper.accessor("title", {
        header: "Title",
        cell: ({ row }) => (
            <div className="max-w-[50px] text-wrap whitespace-pre">
                {row.getValue("title")}
            </div>
        ),
        enableColumnFilter: true,
        filterFn: "includesString",
    }),
    columnHelper.accessor("body", {
        header: "Body",
        cell: ({ row }) => (
            <div className="max-w-[100px] text-wrap  whitespace-pre">
                {row.getValue("body")}
            </div>
        ),
        enableColumnFilter: true,
        filterFn: "includesString",
    })
])