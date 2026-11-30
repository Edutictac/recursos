import {createApp} from 'vue';
import Catalogue from './Catalogue.vue';
import Access from '../account/Access.vue';
import Proposal from '../account/Proposal.vue';
import Sources from '../account/Sources.vue';
import Reviews from '../account/Reviews.vue';
import PackageUpload from '../account/PackageUpload.vue';
export function mountCatalogue(element, options) { return createApp(Catalogue, options).mount(element); }

export function mountAccess(element, options) { return createApp(Access, options).mount(element); }
export function mountProposal(element, options) { return createApp(Proposal, options).mount(element); }
export function mountSources(element, options) { return createApp(Sources, options).mount(element); }
export function mountReviews(element, options) { return createApp(Reviews, options).mount(element); }
export function mountPackageUpload(element, options) { return createApp(PackageUpload, options).mount(element); }
