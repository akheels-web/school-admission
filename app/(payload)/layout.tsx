import type { Metadata } from 'next'
import { handleServerFunctions, RootLayout } from '@payloadcms/next/layouts'
import configPromise from '@payload-config'
import React from 'react'
import '@payloadcms/next/css'
import './admin.css'
import { importMap } from './admin/importMap'

export const metadata: Metadata = {
  title: 'Payload Admin',
}

const serverFunction: handleServerFunctions = async function (args) {
  'use server'
  return handleServerFunctions({
    ...args,
    config: configPromise,
    importMap,
  })
}

const Layout = ({ children }: { children: React.ReactNode }) => (
  <RootLayout config={configPromise} serverFunction={serverFunction} importMap={importMap}>
    {children}
  </RootLayout>
)

export default Layout
