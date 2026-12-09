import type { ComponentType } from 'react'
import { BuildoraPreview, buildoraViews } from './Buildora'
import { ClientFlowPreview, clientflowViews } from './ClientFlow'
import { FactoryOSPreview, factoryViews } from './FactoryOS'
import { GarageLinePreview, garageViews } from './GarageLine'
import { GymDeskPreview, gymViews } from './GymDesk'
import { ShopPilotPreview, shopViews } from './ShopPilot'
import { FitTrackPreview, FIT_H, FIT_W, fittrackViews } from './FitTrack'
import { PREVIEW_H, PREVIEW_W, type PreviewProps, type View } from './kit'
import { LogiTrackPreview, logitrackViews } from './LogiTrack'
import { MarketlyPreview, marketlyViews } from './Marketly'
import { NexusERPPreview, nexusViews } from './NexusERP'
import { WorkSpacePreview, workspaceViews } from './WorkSpace'
import { EduNestPreview, eduViews } from './EduNest'
import { HerdBookPreview, herdViews } from './HerdBook'
import { AgriLinkPreview, agriViews } from './AgriLink'
import { PlantCorePreview, plantViews } from './PlantCore'
import { HomeFixPreview, homefixViews } from './HomeFix'
import { MartCirclePreview, martViews } from './MartCircle'
import { MedLinkPreview, medViews } from './MedLink'

export type PreviewEntry = {
  Component: ComponentType<PreviewProps>
  views: View[]
  width: number
  height: number
  /** Illustrative URL shown in the browser chrome (not a live site). */
  url?: string
  /** Default view for cards / hero. */
  cover: string
}

export const previews: Record<string, PreviewEntry> = {
  'nexus-erp': { Component: NexusERPPreview, views: nexusViews, width: PREVIEW_W, height: PREVIEW_H, url: 'app.nexuserp.demo/dashboard', cover: 'dashboard' },
  clientflow: { Component: ClientFlowPreview, views: clientflowViews, width: PREVIEW_W, height: PREVIEW_H, url: 'app.clientflow.demo/pipeline', cover: 'pipeline' },
  'factory-os': { Component: FactoryOSPreview, views: factoryViews, width: PREVIEW_W, height: PREVIEW_H, url: 'plant.factoryos.demo/floor', cover: 'floor' },
  marketly: { Component: MarketlyPreview, views: marketlyViews, width: PREVIEW_W, height: PREVIEW_H, url: 'marketly.demo', cover: 'store' },
  workspace: { Component: WorkSpacePreview, views: workspaceViews, width: PREVIEW_W, height: PREVIEW_H, url: 'app.workspace.demo/board', cover: 'board' },
  logitrack: { Component: LogiTrackPreview, views: logitrackViews, width: PREVIEW_W, height: PREVIEW_H, url: 'ops.logitrack.demo/fleet', cover: 'fleet' },
  fittrack: { Component: FitTrackPreview, views: fittrackViews, width: FIT_W, height: FIT_H, cover: 'today' },
  gymdesk: { Component: GymDeskPreview, views: gymViews, width: PREVIEW_W, height: PREVIEW_H, url: 'app.gymdesk.demo/overview', cover: 'overview' },
  garageline: { Component: GarageLinePreview, views: garageViews, width: PREVIEW_W, height: PREVIEW_H, url: 'officina-rossi.example', cover: 'website' },
  shoppilot: { Component: ShopPilotPreview, views: shopViews, width: PREVIEW_W, height: PREVIEW_H, url: 'app.shoppilot.demo/inbox', cover: 'inbox' },
  edunest: { Component: EduNestPreview, views: eduViews, width: PREVIEW_W, height: PREVIEW_H, url: 'app.edunest.demo/overview', cover: 'overview' },
  herdbook: { Component: HerdBookPreview, views: herdViews, width: PREVIEW_W, height: PREVIEW_H, url: 'app.herdbook.demo/farm', cover: 'farm' },
  agrilink: { Component: AgriLinkPreview, views: agriViews, width: PREVIEW_W, height: PREVIEW_H, url: 'agrilink.demo/market', cover: 'market' },
  plantcore: { Component: PlantCorePreview, views: plantViews, width: PREVIEW_W, height: PREVIEW_H, url: 'erp.plantcore.demo/plants', cover: 'plants' },
  homefix: { Component: HomeFixPreview, views: homefixViews, width: PREVIEW_W, height: PREVIEW_H, url: 'pos.homefix.demo/counter', cover: 'counter' },
  martcircle: { Component: MartCirclePreview, views: martViews, width: PREVIEW_W, height: PREVIEW_H, url: 'crm.martcircle.demo/customers', cover: 'customers' },
  medlink: { Component: MedLinkPreview, views: medViews, width: PREVIEW_W, height: PREVIEW_H, url: 'app.medlink.demo/overview', cover: 'overview' },
  buildora: { Component: BuildoraPreview, views: buildoraViews, width: PREVIEW_W, height: PREVIEW_H, url: 'buildora.example', cover: 'home' },
}
