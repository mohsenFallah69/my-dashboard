"use client"

import { createColumnHelper } from "@tanstack/react-table"

import { type DataTableFeatures } from "@/components/Table/data-table-features"
import type { User } from "@/types/apiTypes"

const columnHelper = createColumnHelper<DataTableFeatures, User>()

export const userColumns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: "Name",
  }),
  columnHelper.accessor("username", {
    header: "Username",
  }),
  columnHelper.accessor("email", {
    header: "Email",
    enableColumnFilter: false
  }),
  columnHelper.accessor("address.city", {
    header: "Address",
    enableColumnFilter: false
  }),
  columnHelper.accessor("phone", {
    header: "Phone",
    enableColumnFilter: false
  }),
  columnHelper.accessor("website", {
    header: "Website",
    enableColumnFilter: false
  }),
  columnHelper.accessor("company.name", {
    header: "Company",
    enableColumnFilter: false
  })
])