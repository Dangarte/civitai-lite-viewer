/// <reference path="./_docs.d.ts" />
"use strict";


const CONFIG = {
    version: 54,
    updated: '2026-12-26T12:00:00.000Z',
    extensionVertsion: 6,
    logo: 'src/icons/logo.svg',
    title: 'CivitAI Lite Viewer',
    civitai_url: 'https://civitai.red', // (green -> com, com -> red)
    civitai_origins: new Set([
        'https://civitai.com',
        'https://civitai.green',
        'https://civitai.red'
    ]),
    api_url: 'https://civitai.com/api/v1',
    images_url: 'https://image.civitai.com',
    api_status_url: 'https://status.civitai.com/status/public',
    local_params: [ 'target', 'original', 'cache', 'width', 'height', 'fit', 'format', 'quality', 'smoothing', 'position' ], // Parameters to remove when dragging (they were added only for passing parameters from the page to the sw)
    local_urls: {
        local: 'local',
        blurHash: 'local/blurhash'
    },
    langauges: [ 'en', 'ru', 'zh', 'uk' ],
    appearance_normal: {
        appWidth: 1200,
        appWidth_small: 800,
        descriptionMaxWidth: 800,
        imageCard: {
            width: 360,
            gap: 16
        },
        modelCard: {
            width: 300,
            height: 450,
            gap: 16
        },
        modelPage: {
            carouselItemWidth: 450,
            carouselItemsCount: 2,
            carouselGap: 16
        },
        blurHashSize: 30, // minimum size of blur preview
    },
    appearance_small: {
        appWidth: 1200,
        appWidth_small: 800,
        descriptionMaxWidth: 800,
        imageCard: {
            width: 360,
            gap: 10
        },
        modelCard: {
            width: 300,
            height: 450,
            gap: 10
        },
        modelPage: {
            carouselItemWidth: 380,
            carouselItemsCount: 1,
            carouselGap: 10
        },
        blurHashSize: 30, // minimum size of blur preview
    },
    appearance: {},
    theme_dark: {
        colors: {
            bg: {
                body: { rgb: { r: 10, g: 10, b: 10 } },
                darker: { rgb: { r: 20, g: 20, b: 20 } },
                dark: { rgb: { r: 30, g: 30, b: 30 } },
                base: { rgb: { r: 40, g: 40, b: 40 } },
                light: { rgb: { r: 50, g: 50, b: 50 } },
                lighter: { rgb: { r: 60, g: 60, b: 60 } }
            },
            text: {
                darker: { rgb: { r: 153, g: 153, b: 153 } },
                dark: { rgb: { r: 187, g: 187, b: 187 } },
                base: { rgb: { r: 238, g: 238, b: 238 } },
                light: { rgb: { r: 255, g: 255, b: 255 } }
            }
        }
    },
    theme_light: {
        colors: {
            bg: {
                body: { rgb: { r: 245, g: 245, b: 245 } },
                darker: { rgb: { r: 221, g: 221, b: 221 } },
                dark: { rgb: { r: 255, g: 255, b: 255 } },
                base: { rgb: { r: 238, g: 238, b: 238 } },
                light: { rgb: { r: 204, g: 204, b: 204 } },
                lighter: { rgb: { r: 187, g: 187, b: 187 } }
            },
            text: {
                darker: { rgb: { r: 114, g: 114, b: 114 } },
                dark: { rgb: { r: 57, g: 57, b: 57 } },
                base: { rgb: { r: 0, g: 0, b: 0 } },
                light: { rgb: { r: 0, g: 0, b: 0 } }
            }
        }
    },
    theme: {},
    perRequestLimits: {
        models: 60,
        images: 180,
        articles: 60,
        comments: 12,
    },
    timers: {
        cacheWaitMax: 100, // If an infinite feed returns a promise, wait at most N ms before rendering the loading indicator (to avoid flickering when using the network cache instead of the tab cache)
    },
    filters: {
        minPromptLength: 10,
        tagBlacklistPresetKeys: [ 'hideFurry', 'hideExtreme', 'hideGay' ],
        tagBlacklistPresets: {
            hideFurry: [
                "+5140" // furry
            ],
            hideExtreme: [
                "+2637|5219|5510", // "huge ass" or "huge breasts" or "gigantic breasts" (aka inflation)
                "+2561" // "vore"
            ],
            hideGay: [
                // "+3822", // "yaoi" // some times may be wrong tagged
                "+114923+304|2013-5133", // "male focus" and "nude" or "nudity" and not "woman"
                "+279|155871", // "futanari" or "futanari masturbation"
                "+162559", // "ejaculating while penetrated"
                "+308+1788-111991-5146", // "penis" and "close-up" and not "sexual activity" or "sex"
                "+3485" // "femboy"
            ],
            hideGay_nsfw: [ // Soft+ (Mature+ doesn't work because the tags aren't always accurate, and the "futanari" tag might not be in the list at all, and you need to filter it somehow even if the level is only "soft")
                "+114923+5262|3852-111991-5146", // "male focus" and "solo" but not "sexual activity" or "sex"
                // "+5262|3852+112481" // "solo" or "solo focus" and "graphic male nudity"
            ]
        },
        unpopularModels: [ 'SD 1.4', 'SD 1.5', 'SD 1.5 LCM', 'SD 1.5 Hyper', 'SD 2.0', 'SD 2.0 768', 'SD 2.1', 'SD 2.1 768', 'SD 2.1 Unclip', 'SD 3', 'SD 3.5', 'SD 3.5 Large', 'SD 3.5 Large Turbo', 'SD 3.5 Medium', 'SDXL 0.9', 'SDXL 1.0 LCM', 'SDXL Distilled', 'SDXL Hyper', 'SDXL Lightning', 'SDXL Turbo', 'Hunyuan 1', 'Pony V7', 'CogVideoX', 'SVD', 'SVD XT', 'AuraFlow', 'Chroma', 'Kolors', 'Lumina', 'LTXV', 'LTXV2', 'Mochi', 'ODOR', 'PixArt E', 'PixArt a', 'Playground v2', 'Wan Video','Wan Video 1.3B t2v', 'Wan Video 14B i2v 480p', 'Wan Video 14B i2v 720p', 'Wan Video 14B t2v', 'Stable Cascade', 'HiDream', 'HiDream-O1', 'Flux.1 D', 'Flux.1 S', 'Flux.2 D', 'Flux.1 Kontext', 'Lens', 'Lens Turbo', 'Hunyuan Video', 'Reve' ]
    },
    userGroups: {
        // civ_bot = civitai bot (challanges, contest, etc.)
        6235605: 'civ_bot',     // "CivBot"
        12042163: 'civ_staff',  // "CivitaiOfficial"
        1: 'civ_staff',         // "JustMaier"
    },
    minDateForNewBadge: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days model "new" (Dates are in ISO format, so they can be compared as strings)
    timeOut: 20000, // 20 sec (ms)
};

CONFIG.appearance = CONFIG.appearance_normal;
CONFIG.theme = CONFIG.theme_dark;

const SETTINGS = {
    api_key: null,
    language: 'en',
    theme: 'default',
    autoplay: false,
    blackListTags: [],
    blackListUserIds: [],
    blackListTagIds: [],
    hideUnpopularModels: true, // Hide unpopular models from selector list
    hideClosedModels: true,    // Hide closed (api-only) models from selector list
    hideEarlyAccess: false,    // Hide models in "Early Access"
    cleanModelNames: false,    // Clear model names (crop out arch spam from lora names)
    collapseTurbo: true,
    nsfw: true,
    nsfwLevel: 'Mature',
    browsingLevel: 4,
    groupImagesByPost: true,
    sortImagesInPost: true,
    showCurrentModelVersionStats: true,
    hideFurry: false,
    hideGay: false,
    hideExtreme: false,
    hideWithoutTagIds: true,
    hideImagesWithoutPositivePrompt: true,
    hideImagesWithoutNegativePrompt: false,
    hideImagesWithoutResources: false,
    hideVideosOnImageModels: true,
    colorCorrection: true,
    showLogs: true,
    civitaiLinksAltClickByDefault: false,
    useLegacyVirtualList: true,     // Use fake virtual scroll (working default Ctrl + F)
    disableCrossorigin: false,      // disable adding crossorigin attr to img elements (opaque responses, impossible to scale)
    disableRemixAutoload: false,    // Completely disables automatic loading of remix image (image full page)
    disablePostAutoload: true,      // Completely disables automatic loading of post images (image full page)
    disableCommentsAutoload: true,  // Completely disables automatic loading of comments
    disableTagsAutoload: true,      // Completely disables automatic loading of tags (image full page)
    disablePromptFormatting: false, // Completely disable formatting of blocks with prompts (show original content)
    assumeListSameAsModel: false,   // When opening a model from a list, use the value from the list (instead of loading it separately), (assume that when loading a list and a separate model, the data is the same)
    assumeListSameAsImage: false,   // When opening a image from a list, use the value from the list (instead of loading it separately), (assume that when loading a list and a separate image, the data is the same)
};

const DEVMODE = Boolean(localStorage.getItem('civitai-lite-viewer--devmode'));
const EXTENSION_INSTALLED = Boolean(window.proxyFetchCivAPI);

Object.entries(tryParseLocalStorageJSON('civitai-lite-viewer--settings')?.settings ?? {}).forEach(([ key, value ]) => SETTINGS[key] = value);

// Check extension version
if (EXTENSION_INSTALLED) {
    if (CONFIG.extensionVertsion > window.extension_civitaiExtensionProxyAPI_vertsion) {
        document.addEventListener('DOMContentLoaded', () => {
            notify('Outdated version of the extension', 'warning');
        }, { once: true });
    }
}

// =================================

navigator.serviceWorker.register(`service_worker.js?v=${Number(CONFIG.version)}`, { scope: './' });

class CivitaiPublicAPI {
    // https://github.com/civitai/civitai/tree/main/src/pages/api/v1

    static IMAGE_CDN_ROOT = "https://image.civitai.com/xG1nkqKTMzGDvpLrqFT7WA";

    static __moderatorUserIds = new Set(Object.keys(CONFIG.userGroups).map(id => Number(id)).filter(id => CONFIG.userGroups[id].startsWith('civ_')));

    constructor(baseURL = CONFIG.api_url) {
        this.baseURL = baseURL;
    }

    async #getJSON({ url, target }) {
        try {
            const headers = {
                'Accept': 'application/json'
            };

            const data = await fetchJSON(url.toString(), { method: 'GET', headers });
            if (data.error) throw new Error(data.error);

            return data;
        } catch (error) {
            console.error(error);
            console.error(`Failed to fetch ${target ?? 'something'}.`);
            throw error;
        }
    }

    async fetchModels(options = {}) {
        const {
            limit = 20, // 0 ... 100
            cursor,
            query = '',
            tag = '',
            username = '',
            status = '',
            types = [],
            baseModels = [],
            checkpointType = 'All',
            browsingLevel = 0, // ERROR: The server expects a number... but always gets a string from the url as output... as a result it returns an error that the input type is incorrect...
            sort = '',
            period = '',
            rating = '',
            ids = [],
            favorites = false,
            hidden = false,
            primaryFileOnly = false, // Doesn't do anything without a token
            nsfw = false
        } = options;

        const url = new URL(`${this.baseURL}/models`);
        url.searchParams.append('limit', String(Math.min(limit, 100)));
        if (cursor) url.searchParams.append('cursor', cursor);

        if (query) url.searchParams.append('query', query);
        if (tag) url.searchParams.append('tag', tag);
        if (username) url.searchParams.append('username', username);
        if (types.length > 0) url.searchParams.append('types', types.join(','));
        if (baseModels.length > 0) for (const b of baseModels) url.searchParams.append('baseModels', b);
        if (checkpointType !== 'All') url.searchParams.append('checkpointType', checkpointType);
        if (sort) url.searchParams.append('sort', sort);
        if (period) url.searchParams.append('period', period);
        if (rating) url.searchParams.append('rating', rating);
        if (favorites) url.searchParams.append('favorites', 'true');
        if (hidden) url.searchParams.append('hidden', 'true');
        if (nsfw) url.searchParams.append('nsfw', nsfw);
        if (ids && Array.isArray(ids) && ids.length) url.searchParams.append('ids', ids.map(id => Number(id)).join(','));
        // if (primaryFileOnly) url.searchParams.append('primaryFileOnly', 'true'); // (see above)
        // if (browsingLevel) url.searchParams.append('browsingLevel', browsingLevel); // ERROR: (see above)
        if (status) url.searchParams.append('status', status);

        const data = await this.#getJSON({ url, target: 'models' });

        if (data.items && Array.isArray(data.items)) {
            for (const model of data.items) {
                model.creator = model.creator ? CivitaiPublicAPI._prepareUserBlock({ id: model.creator.id ?? model.userId, ...model.creator }) : {};
                if (model.tags && Array.isArray(model.tags)) {
                    const normalizedTags = CivitaiPublicAPI._normalizeTags(model.tags);
                    model.tags = normalizedTags.tags;
                    model.tagIds = normalizedTags.tagIds;
                }
            }
        }


        return data;
    }

    async fetchImages(options = {}) {
        const {
            limit = 20, // 0 ... 200
            cursor,
            modelVersionId,
            postId,
            username = '',
            userId = null,
            type = '',
            tags = [],
            types = [], // convert from private api
            baseModels = [],
            browsingLevel,
            hidden = false,
            withMeta = false,
            withTags = false,
            requiringMeta = false,
            sort = '',
            period = '',
        } = options;

        const url = new URL(`${this.baseURL}/images`);
        url.searchParams.append('limit', limit);
        url.searchParams.append('browsingLevel', '31');
        if (cursor) url.searchParams.append('cursor', cursor);

        if (username) url.searchParams.append('username', username);
        if (userId) url.searchParams.append('userId', userId);
        if (modelVersionId) url.searchParams.append('modelVersionId', modelVersionId);
        if (postId) url.searchParams.append('postId', postId);
        if (sort) url.searchParams.append('sort', sort);
        if (period) url.searchParams.append('period', period);
        if (hidden) url.searchParams.append('hidden', 'true');
        if (type || types.length) url.searchParams.append('type', type || types[0]);
        if (tags.length > 0 && !tags.some(t => typeof t !== 'number' || isNaN(t))) url.searchParams.append('tags', tags.join(','));
        if (baseModels.length > 0) url.searchParams.append('baseModels', baseModels.join(','));
        if (withMeta) url.searchParams.append('withMeta', 'true');
        if (withTags) url.searchParams.append('withTags', 'true');
        if (requiringMeta) url.searchParams.append('requiringMeta', 'true');

        const data = await this.#getJSON({ url, target: 'images' });

        return {
            items: CivitaiPublicAPI._convertImages(data.items, browsingLevel),
            metadata: {
                nextCursor: !data.metadata || data.metadata.nextCursor === -1 ? null : data.metadata.nextCursor
            }
        };

        return data;
    }

    async fetchImageMeta(id, nsfwLevel) {
        const url = new URL(`${this.baseURL}/images`);
        url.searchParams.append('limit', '1');
        url.searchParams.append('withMeta', 'true');
        url.searchParams.append('withTags', 'true');

        if (id) url.searchParams.append('imageId', id);
        if (nsfwLevel) url.searchParams.append('nsfw', nsfwLevel);

        const data = await this.#getJSON({ url, target: `image meta (id: ${id}; nsfwLevel: ${nsfwLevel})` });
        const image = data?.items?.[0] ?? null;

        if (image) {
            const meta = image.meta?.meta || image.meta;
            if (meta && !meta.baseModel && image.baseModel) meta.baseModel = image.baseModel;
        }

        return image;
    }

    async fetchModelInfo(id) {
        const url = new URL(`${this.baseURL}/models/${id}`);

        const data = await this.#getJSON({ url, target: 'model info' });

        data.creator = data.creator ? CivitaiPublicAPI._prepareUserBlock({ id: data.creator.id ?? data.userId, ...data.creator }) : {};
        if (data.tags && Array.isArray(data.tags)) {
            const normalizedTags = CivitaiPublicAPI._normalizeTags(data.tags);
            data.tags = normalizedTags.tags;
            data.tagIds = normalizedTags.tagIds;
        }

        return data;
    }

    async fetchModelVersionInfo(id, byHash = false) {
        const url = `${this.baseURL}/model-versions/${byHash ? `by-hash/${encodeURIComponent(id)}` : id}`;

        const data = await this.#getJSON({ url, target: 'model version info' });
        return data;
    }

    async fetchArticles(options = {}) {
        const {
            limit = 60,
            cursor,
            username = '',
            nsfw = false,
            query = '',
            sort = '',
            period = '',
            tags = [],
        } = options;

        const url = new URL(`${this.baseURL}/articles`);
        url.searchParams.append('limit', limit);
        if (cursor) url.searchParams.append('cursor', cursor);

        if (username) url.searchParams.append('username', username);
        if (sort) url.searchParams.append('sort', sort);
        if (period) url.searchParams.append('period', period); // server ignore this
        if (nsfw) url.searchParams.append('nsfw', nsfw);
        if (query) url.searchParams.append('query', query);
        if (tags.length > 0 && !tags.some(t => typeof t !== 'number' || isNaN(t))) url.searchParams.append('tags', tags.join(','));

        const data = await this.#getJSON({ url, target: 'articles' });

        if (data.items && Array.isArray(data.items)) {
            for (const article of data.items) {
                article.coverImage = CivitaiPublicAPI._prepareMedia(article.coverImage);
                article.user = CivitaiPublicAPI._prepareUserBlock(article.user);
                if (article.tags && Array.isArray(article.tags)) {
                    if (!article.category) article.category = article.tags.find(t => t.isCategory)?.name || 'misc';
                    const normalizedTags = CivitaiPublicAPI._normalizeTags(article.tags);
                    article.tags = normalizedTags.tags;
                    article.tagIds = normalizedTags.tagIds;
                }
            }
        }

        return data;
    }

    async fetchArticle(id) {
        const url = new URL(`${this.baseURL}/articles/${id}`);

        const data = await this.#getJSON({ url, target: 'article info' });

        data.coverImage = CivitaiPublicAPI._prepareMedia(data.coverImage);
        data.user = CivitaiPublicAPI._prepareUserBlock(data.user);
        data.stats = CivitaiPublicAPI._prepareStats(data.stats);

        if (data.tags && Array.isArray(data.tags)) {
            if (!data.category) data.category = data.tags.find(t => t.isCategory)?.name || 'misc';
            const normalizedTags = CivitaiPublicAPI._normalizeTags(data.tags);
            data.tags = normalizedTags.tags;
            data.tagIds = normalizedTags.tagIds;
        }

        return data;
    }

    async fetchCollectionInfo(id) {
        const url = new URL(`${this.baseURL}/collections/${id}`);

        const data = await this.#getJSON({ url, target: 'collection info' });

        data.coverImage = CivitaiPublicAPI._prepareMedia(data.coverImage);
        data.user = CivitaiPublicAPI._prepareUserBlock(data.user);
        data.stats = CivitaiPublicAPI._prepareStats(data.stats);

        return data;
    }

    // Empty functions for ts

    async fetchPostInfo(id) {
        return {};
    }

    async fetchComments(options = {}) {
        return {
            items: [],
            metadata: {
                nextCursor: null
            }
        };
    }

    async fetchComment(options = {}) {
        return {};
    }

    async fetchStickers(ids) {
        return [];
    }

    async fetchVotableTags(id, type) {
        return [];
    }

    //

    static _normalizeTags(rawTags) {
        const tagIds = [];
        const tags = [];

        if (!rawTags || !Array.isArray(rawTags) || !rawTags.length) return { tags, tagIds };

        const fromObject = Boolean(rawTags[0].name !== undefined || rawTags[0].id !== undefined);
        const fromTagIds = Boolean(!fromObject && typeof rawTags[0] === 'number');
        if (fromObject) {
            for (const tag of rawTags) {
                tags.push(tag);
                if (tag.id !== undefined) tagIds.push(tag.id);
            }
        } else {
            for (const tag of rawTags) {
                if (fromTagIds) {
                    tagIds.push(tag);
                    tags.push({ name: String(tag), id: tag });
                } else {
                    tags.push({ name: String(tag) });
                }
            }
        }

        return { tags, tagIds };
    }

    // "1de4c2db-54a0-4fed-994f-45604bbdf0bc" --> url
    static _convertUrlIdToUrl({ urlId, itemId, type = 'image', width = 450 }) {
        if (!urlId) return '';
        if (urlId.startsWith('http')) return urlId;
        return `${this.IMAGE_CDN_ROOT}/${urlId}/width=${width}/${itemId}${type === 'image' ? '.jpeg' : '.mp4'}`; // .jpeg or .mp4 - otherwise cf will return "cf-cache-status DYNAMIC"
    }

    static _convertImages(items, browsingLevel, skipNSFWLevelFilter = false) {
        const hideMinor = browsingLevel >= 2;
        const filterNSFW = !skipNSFWLevelFilter;
        const resultItems = [];

        for (const item of items) {
            if (hideMinor && item.minor) continue; // 2 = Soft. Hide all minors if browsingLevel is Soft+

            const nsfwLevel = typeof item.nsfwLevel === 'number' ? item.nsfwLevel : typeof item.browsingLevel === 'number' ? item.browsingLevel : 0;

            // Hide all above current browsingLevel level
            if (filterNSFW && nsfwLevel > browsingLevel) continue;

            // Hide broken images
            if (!item.width || !item.height) {
                console.warn('The API returned a broken image, it has no dimensions...', item);
                continue;
            }

            const civitaiResources = [];
            if (item.hasMeta && !item.meta) {
                if (item.modelVersionIds && Array.isArray(item.modelVersionIds)) {
                    for (const id of item.modelVersionIds) {
                        civitaiResources.push({ modelVersionId: id });
                    }
                }
                if (item.modelVersionIdsManual && Array.isArray(item.modelVersionIdsManual)) {
                    for (const id of item.modelVersionIdsManual) {
                        civitaiResources.push({ modelVersionId: id });
                    }
                }
                if (item.modelVersionId) civitaiResources.push({ modelVersionId: item.modelVersionId });
            }

            const user = item.user || {};
            if (!user.username && item.username) user.username = item.username;

            const normalizedTags = this._normalizeTags(item.tagIds || item.tags);
            const newItem = {
                id: item.id,
                hash: item.hash,
                meta: item.hasMeta ? item.meta || {
                    prompt: item.hasPositivePrompt ? `[Fake prompt, the API says there should be something here, but it didn't return anything]` : null,
                    negativePrompt: `[Fake prompt, API returned nothing]`,
                    civitaiResources: civitaiResources,
                } : null,
                postId: item.postId,
                userId: user?.id,
                username: user?.username || '[username]',
                tags: normalizedTags.tags,
                tagIds: normalizedTags.tagIds,
                url: !item.url || item.url?.startsWith('https:') ? item.url : this._convertUrlIdToUrl({ urlId: item.url, type: item.type, itemId: item.id, width: 450 }),
                width: item.width,
                height: item.height,
                nsfwLevel: item.nsfwLevel,
                browsingLevel: nsfwLevel,
                type: item.type,
                createdAt: item.createdAt,
                publishedAt: item.publishedAt,
                stats: item.stats ? this._prepareStats(item.stats) : {}
            };

            if (item.type === 'video') {
                newItem.duration = item.metadata?.duration;
                newItem.audio = item.metadata?.audio;
            }

            resultItems.push(newItem);
        }

        return resultItems;
    }

    static _prepareStats(rawStats) {
        if (!rawStats || typeof rawStats !== 'object') return {};

        const result = {};

        for (const key in rawStats) {
            const value = rawStats[key];
            if (Number.isFinite(value)) {
                const normalizedKey = key.endsWith('AllTime') ? key.slice(0, -7) : key;
                result[normalizedKey] = value;
            }
        }

        return result;
    }

    static _prepareMedia(media) {
        if (!media || typeof media !== 'object') return null;

        const normalizedTags = this._normalizeTags(media.tags);

        return {
            url: !media.url || media.url?.startsWith('https:') ? media.url : this._convertUrlIdToUrl({ urlId: media.url, type: media.type, width: 450, itemId: media.id }),
            hash: media.hash,
            width: media.width,
            height: media.height,
            nsfwLevel: media.nsfwLevel,
            id: media.id,
            tags: normalizedTags.tags,
            tagIds: normalizedTags.tagIds,
            type: media.type,
            createdAt: media.createdAt
        };
    }

    static _prepareUserBlock(user) {
        if (!user || typeof user !== 'object') return {};

        const isModerator = user.isModerator || this.__moderatorUserIds.has(user.id) || false;

        if (user.deletedAt) {
            return {
                id: user.id,
                isModerator: isModerator,
                deletedAt: user.deletedAt,
                username: '[deleted]'
            };
        }

        const urlId = user.profilePicture?.url || user.image;

        return {
            id: user.id,
            isModerator: isModerator,
            username: user.username || '[username]',
            image: !urlId || urlId?.startsWith('https:') ? urlId : this._convertUrlIdToUrl({ urlId: urlId, type: 'image', itemId: user.username ? encodeURIComponent(user.username) : user.id, width: 96 }),
            imageMeta: user.profilePicture ? {
                hash: user.profilePicture.hash ?? null,
                width: user.profilePicture.width ?? null,
                height: user.profilePicture.height ?? null,
            } : null,
        };
    }
}

/**
 * The original API class with modified requests via an iframe proxy
 * (with responses converted to the original format)
 */
class CivitaiExtensionProxyAPI extends CivitaiPublicAPI {
    constructor(baseURL) {
        super(baseURL);
        console.log(`[API Bridge] Uses the civitai.red original API instead of the public one`);
    }

    async #getJSON({ route, params, target }) {
        try {
            const data = await window.proxyFetchCivAPI(route, params);
            // console.log(`[API Bridge] (${target}) Raw Data`, data);

            const error = data.error ?? data.response?.error;
            if (error) {
                if (error instanceof Error) throw error;
                let message = '';

                // try to decode "devalue" error
                if (typeof error === 'string') {
                    try {
                        const jsonError = this.#parseDevalue(error);
                        message = jsonError.message;
                    } catch {}
                } else {
                    message = error.message ?? error.json?.message;
                }

                throw new Error(message || 'Unknown error');
            }

            let result = data.response?.result?.data ?? data.response;

            // try to decode "devalue"
            if (typeof result === 'string') {
                try {result = { json: this.#parseDevalue(result) };} catch {}
            }

            if (!result.json) {
                console.log('[DEBUG] Invalid response. ', result);
                throw new Error('Invalid response.', { cause: result });
            }

            return result.json;
        } catch (error) {
            console.error(error);
            console.error(`Failed to fetch ${target ?? 'something'}.`);
            throw error;
        }
    }

    #parseDevalue(input) {
        let serialized;
        if (typeof input === 'string') {
            if (/[\x00-\x1f\x7f-\x9f]/.test(input)) {
                input = input.replace(/[\x00-\x1f\x7f-\x9f]/g, m => {
                    return m === '\n' ? '\\n' : m === '\r' ? '\\r' : m === '\t' ? '\\t' : '\\u00' + m.charCodeAt(0).toString(16).padStart(2, '0');
                });
            }
            serialized = JSON.parse(input);
        } else {
            serialized = input;
        }

        if (!Array.isArray(serialized)) return serialized;

        const len = serialized.length;
        const cache = new Array(len);

        function revive(index) {
            if (typeof index !== 'number' || index < 0 || index >= len) return index;
            if (cache[index] !== undefined) return cache[index];

            const val = serialized[index];
            if (val === null || typeof val !== 'object') return val;

            if (Array.isArray(val)) {
                const valLen = val.length;

                if (valLen === 2 && typeof val[0] === 'string') {
                    const tag = val[0];
                    const payloadIdx = val[1];

                    if (tag === 'Date') {
                        const payload = revive(payloadIdx);
                        const parsedDate = new Date(payload);
                        const res = isNaN(parsedDate.getTime()) ? payload : parsedDate;
                        return (cache[index] = res);
                    }
                    if (tag === 'BigInt') {
                        return (cache[index] = BigInt(revive(payloadIdx)));
                    }
                    if (tag === 'Set') {
                        const set = new Set();
                        cache[index] = set;
                        const payload = revive(payloadIdx);
                        if (Array.isArray(payload)) {
                            for (let i = 0; i < payload.length; i++) set.add(payload[i]);
                        }
                        return set;
                    }
                    if (tag === 'Map') {
                        const map = new Map();
                        cache[index] = map;
                        const payload = revive(payloadIdx);
                        if (Array.isArray(payload)) {
                            for (let i = 0; i < payload.length; i++) {
                                const entry = payload[i];
                                if (Array.isArray(entry)) map.set(entry[0], entry[1]);
                            }
                        }
                        return map;
                    }
                } else if (valLen === 1 && val[0] === 'undefined') {
                    cache[index] = undefined;
                    return undefined;
                }

                const arr = new Array(valLen);
                cache[index] = arr;
                for (let i = 0; i < valLen; i++) {
                    arr[i] = revive(val[i]);
                }
                return arr;
            }

            const obj = {};
            cache[index] = obj;
            const keys = Object.keys(val);
            for (let i = 0; i < keys.length; i++) {
                const key = keys[i];
                obj[key] = revive(val[key]);
            }
            return obj;
        }

        return revive(0);
    }

    #MARK_RULES = {
        bold: t => `<strong>${t}</strong>`,
        italic: t => `<em>${t}</em>`,
        underline: t => `<u>${t}</u>`,
        strike: t => `<del>${t}</del>`,
        code: t => `<code>${t}</code>`,
        highlight: t => `<mark>${t}</mark>`,
        textStyle: (t, attrs) => {
            const styles = [];
            if (attrs.color) styles.push(`color: ${attrs.color}`);
            if (attrs.backgroundColor) styles.push(`background-color: ${attrs.backgroundColor}`);
            if (attrs.fontFamily) styles.push(`font-family: ${attrs.fontFamily}`);
            if (attrs.fontSize) styles.push(`font-size: ${attrs.fontSize}`);
            if (attrs.lineHeight) styles.push(`line-height: ${attrs.lineHeight}`);
            return styles.length > 0 ? `<span style="${styles.join('; ')}">${t}</span>` : t;
        },
        link: (t, attrs) => {
            const href = attrs.href || '#';
            const safeHref = href.startsWith('javascript:') ? '#' : escapeHtml(href);
            return `<a href="${safeHref}" target="_blank" rel="nofollow noopener">${t}</a>`;
        }
    };
    #BLOCK_RULES = {
        doc: ctx => ctx.children,
        paragraph: ctx => `<p>${ctx.children}</p>`,
        heading: ctx => {
            const level = Math.min(Math.max(ctx.node.attrs?.level || 1, 1), 6);
            return `<h${level}>${ctx.children}</h${level}>`;
        },
        bulletList: ctx => `<ul>${ctx.children}</ul>`,
        orderedList: ctx => `<ol>${ctx.children}</ol>`,
        listItem: ctx => `<li>${ctx.children}</li>`,
        blockquote: ctx => `<blockquote>${ctx.children}</blockquote>`,
        codeBlock: ctx => `<pre><code>${ctx.children}</code></pre>`,
        horizontalRule: () => `<hr />`,
        hardBreak: () => `<br />`,
        image: ctx => {
            const { src, alt } = ctx.node.attrs || {};
            return `<img src="${escapeHtml(src || '')}" alt="${escapeHtml(alt || '')}" style="max-width: 100%;" />`;
        },
        video: ctx => `<video controls src="${escapeHtml(ctx.node.attrs?.src || '')}" style="max-width: 100%;"></video>`,
        media: ctx => {
            const { type, url: urlId, filename } = ctx.node.attrs || {};
            const url = CivitaiPublicAPI._convertUrlIdToUrl({ urlId, itemId: encodeURIComponent(filename || ''), width: 525 });
            if (type === 'video') return `<video controls src="${escapeHtml(url)}" style="max-width: 100%;"></video>`;
            return `<img src="${escapeHtml(url)}" alt="${escapeHtml(filename || '')}" style="max-width: 100%;" />`; // if (type === 'image')
        },
        timestamp: ctx => {
            const { value: timestampS, style } = ctx.node.attrs || {};
            const timestampMs = Number(timestampS) * 1000;
            const date = new Date(timestampMs);
            const isoString = isNaN(date.getTime()) ? 'Ivalid Date' : date.toISOString();

            if (style === 'R') {
                return `<relative-time datetime="${isoString}"></relative-time>`;
            }

            const formatOptions = {
                t: { hour: '2-digit', minute: '2-digit' },
                T: { hour: '2-digit', minute: '2-digit', second: '2-digit' },
                d: { day: '2-digit', month: '2-digit', year: 'numeric' },
                D: { day: 'numeric', month: 'long', year: 'numeric' },
                f: { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' },
                F: { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }
            };

            const options = formatOptions[style] || formatOptions.f;
            const formattedText = new Intl.DateTimeFormat('default', options).format(date);

            return `<time datetime="${isoString}">${formattedText}</time>`;
        }
    };
    #convertContentToHtml(node) {
        if (!node) return '';

        // text
        if (node.type === 'text') {
            let text = escapeHtml(node.text || '');
            if (node.marks) {
                for (const mark of node.marks) {
                    const rule = this.#MARK_RULES[mark.type];
                    if (rule) text = rule(text, mark.attrs || {});
                }
            }
            return text;
        }

        // parse
        const childrenHtml = node.content ? node.content.map(child => this.#convertContentToHtml(child)).join('') : '';

        // blocks
        const renderer = this.#BLOCK_RULES[node.type];
        if (renderer) return renderer({ children: childrenHtml, node });

        console.warn('Unknown node type:', node.type, node);
        return childrenHtml;
    }

    #convertFiles(files, type) {
        if (!files || !Array.isArray(files) || !files.length) return [];
        return files.map(file => {
            const metadata = file.metadata ? {
                format: file.metadata.format,
                size: file.metadata.size,
                fp: file.metadata.fp,
            } : {};

            const hashes = {};
            if (file.hashes) {
                for(const h of file.hashes) {
                    hashes[h.type] = h.hash;
                }
            }

            return {
                id: file.id,
                modelVersionId: file.modelVersionId,
                sizeKB: file.sizeKB,
                name: file.name,
                type: file.type,
                pickleScanResult: file.pickleScanResult,
                pickleScanMessage: file.pickleScanMessage,
                virusScanResult: file.virusScanResult,
                virusScanMessage: file.virusScanMessage,
                scannedAt: file.scannedAt,
                metadata: metadata,
                hashes: hashes,
                url: file.url,
                downloadUrl: `${CONFIG.civitai_url}/api/download/models/${file.modelVersionId}?fileId=${file.id}`,
                // downloadUrl: `${CONFIG.civitai_url}/api/download/${type}/${file.id}?type=${file.type}${metadata ? `&format=${metadata.format}${metadata.size ? `&size=${metadata.size}`: ''}&fp=${metadata.fp}` : ''}`,
            }
        });
    }

    async fetchImages(options = {}) {
        const {
            limit = 20, // 0 ... 100
            cursor,
            modelVersionId,
            collectionId,
            postId,
            username = '',
            baseModels = [],
            prioritizedUserIds = [],
            types = [],
            browsingLevel,
            withMeta = false,
            sort = '',
            period = '',
        } = options;

        const disableIndex = Boolean(collectionId); // Due to index, collection parameter is ignored

        const input = {
            json: {
                periodMode: 'published',
                useIndex: !disableIndex,
                include: ["cosmetics"],
                withMeta,
                excludedTagIds: [],
                // authed: true,
                cursor
            }
        };

        if (period) input.json.period = period;
        if (sort) input.json.sort = sort;
        // if (browsingLevel) input.json.browsingLevel = browsingLevel; // Error: Strict limitation: i.e. if you specify Mature, it will be ONLY Mature, instead of Soft + Mature
        if (limit) input.json.limit = Math.min(limit, 100);
        if (modelVersionId) input.json.modelVersionId = +modelVersionId;
        if (collectionId) input.json.collectionId = +collectionId;
        if (postId) input.json.postId = +postId;
        if (username) input.json.username = username;
        if (types?.length > 0) input.json.types = types;
        if (baseModels?.length > 0) input.json.baseModels = baseModels;
        if (prioritizedUserIds?.length > 0) input.json.prioritizedUserIds = prioritizedUserIds;

        const data = await this.#getJSON({ route: 'image.getInfinite', params: { input }, target: 'images' });

        return {
            items: CivitaiPublicAPI._convertImages(data.items, browsingLevel),
            metadata: {
                nextCursor: data.nextCursor === -1 ? null : data.nextCursor
            }
        };
    }

    async fetchArticles(options = {}) {
        const {
            limit = 20, // 0 ... 100
            cursor,
            username = '',
            tags = [],
            browsingLevel,
            collectionId,
            sort = '',
            period = '',
        } = options;

        const input = {
            json: {
                periodMode: 'published',
                include: ["cosmetics", "meta"],
                excludedTagIds: [],
                // authed: true,
                cursor,
            }
        };

        if (period) input.json.period = period;
        if (sort) input.json.sort = sort;
        // if (browsingLevel) json.browsingLevel = browsingLevel; // Error: Strict limitation: i.e. if you specify Mature, it will be ONLY Mature, instead of Soft + Mature
        if (limit) input.json.limit = Math.min(limit, 100);
        if (collectionId) input.json.collectionId = +collectionId;
        if (username) input.json.username = String(username);
        if (tags.length > 0 && !tags.some(t => typeof t !== 'number' || isNaN(t))) input.json.tags = tags;

        const data = await this.#getJSON({ route: 'article.getInfinite', params: { input }, target: 'articles' });

        const items = data.items.map(item => {
            if (browsingLevel >= 2 && item.minor) return null; // 2 = Soft. Hide all minors if browsingLevel is Soft+
            if (item.nsfwLevel > browsingLevel) return null; // Hide all above current browsingLevel level

            const normalizedTags = CivitaiPublicAPI._normalizeTags(item.tags);

            return {
                id: item.id,
                title: item.title,
                category: item.tags?.find(t => t.isCategory)?.name || 'misc',
                availability: item.availability,
                userId: item.user?.id,
                coverImage: CivitaiPublicAPI._prepareMedia(item.coverImage),
                user: CivitaiPublicAPI._prepareUserBlock(item.user),
                tags: normalizedTags.tags,
                tagIds: normalizedTags.tagIds,
                nsfwLevel: item.nsfwLevel,
                updatedAt: item.updatedAt,
                publishedAt: item.publishedAt,
                stats: CivitaiPublicAPI._prepareStats(item.stats)
            };
        }).filter(Boolean);

        return {
            items,
            metadata: {
                nextCursor: data.nextCursor === -1 ? null : data.nextCursor
            }
        };
    }

    async fetchArticle(id) {
        const input = {
            json: {
                // authed: true,
                id: Number(id)
            }
        };

        const article = await this.#getJSON({ route: 'article.getById', params: { input }, target: `article (id: ${id})` });

        const normalizedTags = CivitaiPublicAPI._normalizeTags(article.tags);

        return {
            id: article.id,
            availability: article.availability,
            title: article.title,
            user: CivitaiPublicAPI._prepareUserBlock(article.user),
            content: article.contentJson ? this.#convertContentToHtml(article.contentJson) : article.content,
            category: article.tags?.find(t => t.isCategory)?.name || 'misc',
            attachments: this.#convertFiles(article.attachments, 'attachments'),
            createdAt: article.createdAt,
            publishedAt: article.publishedAt,
            updatedAt: article.updatedAt,
            nsfwLevel: article.nsfwLevel,
            tags: normalizedTags.tags,
            tagIds: normalizedTags.tagIds,
            coverImage: CivitaiPublicAPI._prepareMedia(article.coverImage),
            stats: CivitaiPublicAPI._prepareStats(article.stats)
        };
    }

    // This is necessary because the public API does not include paid models, need at least know about them
    async fetchModels(options) {
        const {
            limit = 20, // 0 ... 100
            cursor,
            query = '',
            tag = '',
            collectionId,
            username = '',
            types = [],
            baseModels = [],
            checkpointType = 'All',
            browsingLevel,
            sort = '',
            period = '',
            combineWithPublicData = false // Needed to get model version statistics
        } = options;

        const input = {
            json: {
                periodMode: 'published',
                include: ['cosmetics'],
                excludedTagIds: [],
                // authed: true,
                browsingLevel: 9999, // get all lvls (otherwise, there will be the same error as with the images)
                cursor
            }
        };

        if (period) input.json.period = period;
        if (sort) input.json.sort = sort;
        if (limit) input.json.limit = Math.min(limit, 100); // useless (dont work)
        // if (browsingLevel) input.json.browsingLevel = browsingLevel;
        if (checkpointType !== 'All') input.json.checkpointType = checkpointType;
        if (types?.length > 0) input.json.types = types;
        if (collectionId) input.json.collectionId = +collectionId;
        if (username) input.json.username = username;
        if (query) input.json.query = query;
        if (tag) input.json.tag = tag;
        if (baseModels?.length > 0) input.json.baseModels = baseModels;
        const data = await this.#getJSON({ route: 'model.getAll', params: { input }, target: 'models' });

        const dataPublicModelsById = new Map();
        if (combineWithPublicData && data.items?.length) {
            const modelIds = data.items.map(item => item.id);

            const chunkSize = 100;
            const chunks = [];
            for (let i = 0; i < modelIds.length; i += chunkSize) {
                chunks.push(modelIds.slice(i, i + chunkSize));
            }

            const publicResponses = await Promise.all(chunks.map(idsChunk => super.fetchModels({ ids: idsChunk, limit: chunkSize, nsfw: true, earlyAccess: true })));

            for (const res of publicResponses) {
                if (Array.isArray(res?.items)) {
                    for (const model of res.items) {
                        dataPublicModelsById.set(model.id, model);
                    }
                }
            }
        }

        const items = [];
        const hideMinor = browsingLevel >= 2; // 2 = Soft. Hide all minors if browsingLevel is Soft+
        const maxNsfwLevel = browsingLevel * 2; // Hide all above current browsingLevel level // kinda strange lvls in models (60? what?)

        for (const item of data.items) {
            if (hideMinor && item.minor) continue;
            // if (item.nsfwLevel > maxNsfwLevel) continue; // DISABLED: Too useless - this value means nothing on the model itself

            const isUpdate = (Date.parse(item.lastVersionAt) - Date.parse(item.publishedAt)) > 60000;

            const version = item.version;
            const publicModel = combineWithPublicData ? dataPublicModelsById.get(item.id) : null;
            const modelVersions = publicModel?.modelVersions && Array.isArray(publicModel.modelVersions) ? publicModel.modelVersions : [];

            if (modelVersions.length) {
                // Set some fields from the private API, such as images with tags, and put it on first place in list
                const versionId = version.id;
                const index = modelVersions.findIndex(v => v.id === versionId);
                if (index !== -1) {
                    const modelVersion = modelVersions[index];
                    modelVersion.images = CivitaiPublicAPI._convertImages(item.images, browsingLevel, true);
                    modelVersion.availability = version.availability;
                    modelVersion.earlyAccessDeadline = item.earlyAccessDeadline;
                    modelVersion.hasActivePaidAccess = item.hasActivePaidAccess;
                    modelVersions.splice(index, 1);
                    modelVersions.unshift(modelVersion);
                } else {
                    modelVersions.unshift({
                        id: version.id,
                        name: version.name,
                        images: CivitaiPublicAPI._convertImages(item.images, browsingLevel, true),
                        availability: version.availability,
                        earlyAccessDeadline: item.earlyAccessDeadline,
                        hasActivePaidAccess: item.hasActivePaidAccess,
                        baseModel: version.baseModel,
                        createdAt: version.createdAt instanceof Date ? version.createdAt.toISOString() : version.createdAt,
                        publishedAt: version.publishedAt instanceof Date ? version.publishedAt.toISOString() : version.publishedAt,
                        nsfwLevel: version.nsfwLevel,
                        trainedWords: version.trainedWords || [],
                        stats: null
                    });
                }
            } else {
                modelVersions.push({
                    id: version.id,
                    name: version.name,
                    images: CivitaiPublicAPI._convertImages(item.images, browsingLevel, true),
                    availability: version.availability,
                    earlyAccessDeadline: item.earlyAccessDeadline,
                    hasActivePaidAccess: item.hasActivePaidAccess,
                    baseModel: version.baseModel,
                    createdAt: version.createdAt instanceof Date ? version.createdAt.toISOString() : version.createdAt,
                    publishedAt: version.publishedAt instanceof Date ? version.publishedAt.toISOString() : version.publishedAt,
                    nsfwLevel: version.nsfwLevel,
                    trainedWords: version.trainedWords || [],
                    stats: null
                });

                if (isUpdate) {
                    modelVersions.push({
                        publishedAt: item.publishedAt,
                        name: `[Fake name, the API says there should be something here, but it didn't return anything]`,
                        isPlaceholderModel: true
                    });
                }
            }

            const normalizedTags = CivitaiPublicAPI._normalizeTags(item.tags);

            items.push({
                id: item.id,
                name: item.name,
                type: item.type,
                nsfwLevel: item.nsfwLevel,
                availability: item.availability,
                baseModels: item.baseModels && Array.isArray(item.baseModels) ? item.baseModels : [],
                creator: CivitaiPublicAPI._prepareUserBlock(item.user),
                description: publicModel?.description || '',
                modelVersions: modelVersions,
                userId: item.user?.id,
                tags: normalizedTags.tags,
                tagIds: normalizedTags.tagIds,
                stats: CivitaiPublicAPI._prepareStats(item.rank)
            });
        }

        return {
            items,
            metadata: {
                nextCursor: data.nextCursor === -1 ? null : data.nextCursor
            }
        };
    }

    // No images, required second request from page
    async fetchModelInfo(id) {
        const input = {
            json: {
                // authed: true,
                id: Number(id)
            }
        };

        // use Public API for load images
        const [ data, dataPublic ] = await Promise.all([
            this.#getJSON({ route: 'model.getById', params: { input }, target: `model (id: ${id})` }),
            super.fetchModelInfo(id)
        ]);

        const dataPublicModelVersionsById = new Map();
        if (dataPublic && dataPublic.modelVersions && Array.isArray(dataPublic.modelVersions)) {
            // Fix download urls (switch to red)
            const comUrl = 'https://civitai.com/';
            const redUrl = 'https://civitai.red/';
            for (const version of dataPublic.modelVersions) {
                if (version.files && Array.isArray(version.files)) {
                    for (const file of version.files) {
                        file.downloadUrl = file.downloadUrl?.replace(comUrl, redUrl);
                    }
                }

                dataPublicModelVersionsById.set(version.id, version);
            }

            // Fix creator id
            if (dataPublic.creator && !dataPublic.creator?.id && dataPublic.userId) dataPublic.creator.id = dataPublic.userId;
        }

        const model = data;

        const normalizedTags = CivitaiPublicAPI._normalizeTags(model.tags || dataPublic.tags);

        return {
            id: model.id,
            availability: model.availability,
            checkpointType: model.checkpointType,
            type: model.type,
            earlyAccessDeadline: model.earlyAccessDeadline,
            hasSuggestedResources: model.hasSuggestedResources,
            name: model.name,
            creator: CivitaiPublicAPI._prepareUserBlock(model.user),
            description: model.description,
            publishedAt: model.publishedAt,
            updatedAt: model.updatedAt,
            nsfwLevel: model.nsfwLevel,
            modelVersions: model.modelVersions.map(version => {
                const publicVersion = dataPublicModelVersionsById.get(version.id);

                const images = version?.images && Array.isArray(version.images) ? version.images : publicVersion?.images && Array.isArray(publicVersion.images) ? publicVersion.images : null;

                return {
                    id: version.id,
                    modelId: version.modelId,
                    name: version.name,
                    files: this.#convertFiles(version.files, 'models'),
                    images: images ? CivitaiPublicAPI._convertImages(images, 32, true) : null,
                    description: version.description,
                    availability: version.earlyAccessConfig ? 'EarlyAccess' : version.availability,
                    earlyAccessConfig: version.earlyAccessConfig,
                    earlyAccessDeadline: version.earlyAccessDeadline,
                    paidAccess: version.paidAccess,
                    baseModel: version.baseModel,
                    createdAt: version.createdAt,
                    publishedAt: version.publishedAt,
                    nsfwLevel: version.nsfwLevel,
                    trainedWords: version.trainedWords || [],
                    stats: CivitaiPublicAPI._prepareStats(version.rank)
                };
            }),
            tags: normalizedTags.tags,
            tagIds: normalizedTags.tagIds,
            stats: CivitaiPublicAPI._prepareStats(model.rank)
        };
    }

    async fetchCollectionInfo(id) {
        const input = {
            json: {
                // authed: true,
                id: Number(id)
            }
        };

        const data = await this.#getJSON({ route: 'collection.getById', params: { input }, target: `collection (id: ${id})` });
        const collection = data.collection;

        return {
            id: collection.id,
            availability: collection.availability,
            name: collection.name,
            user: CivitaiPublicAPI._prepareUserBlock(collection.user),
            description: collection.description,
            mode: collection.mode,
            type: collection.type,
            metadata: { ...collection.metadata },
            nsfwLevel: collection.nsfwLevel,
            image: CivitaiPublicAPI._prepareMedia(collection.image),
        };
    }

    async fetchPostInfo(id) {
        const input = {
            json: {
                // authed: true,
                id: Number(id)
            }
        };

        const post = await this.#getJSON({ route: 'post.get', params: { input }, target: `post (id: ${id})` });

        const normalizedTags = CivitaiPublicAPI._normalizeTags(post.tags);

        return {
            id: post.id,
            availability: post.availability,
            title: post.title,
            user: CivitaiPublicAPI._prepareUserBlock(post.user),
            description: post.detail,
            category: post.tags?.find(t => t.isCategory)?.name || 'misc',
            publishedAt: post.publishedAt,
            nsfwLevel: post.nsfwLevel,
            collectionId: post.collectionId,
            tags: normalizedTags.tags,
            tagIds: normalizedTags.tagIds,
        };
    }

    async fetchImageMeta(id) {
        const input = {
            json: {
                id: Number(id)
            }
        };

        const [image, generation] = await Promise.all([
            this.#getJSON({
                route: 'image.get',
                params: { input },
                target: `image (id: ${id})`
            }),
            this.#getJSON({
                route: 'image.getGenerationData',
                params: { input },
                target: `image generation data (id: ${id})`
            }).catch(error => {
                if (error?.message === 'Sign in to see generation data') return { error: error.message };
                throw error;
            })
        ]);

        const normalizedTags = CivitaiPublicAPI._normalizeTags(image.tags);

        const resultImage = {
            id: image.id,
            postId: image.postId,
            url: !image.url || image.url?.startsWith('https:') ? image.url : CivitaiPublicAPI._convertUrlIdToUrl({ urlId: image.url, type: image.type, itemId: image.id, width: 450 }),
            nsfwLevel: image.nsfwLevel,
            width: image.width,
            height: image.height,
            hash: image.hash,
            type: image.type,
            createdAt: image.createdAt,
            username: image.user?.username,
            user: CivitaiPublicAPI._prepareUserBlock(image.user),
            stats: CivitaiPublicAPI._prepareStats(image.stats),
            meta: generation?.meta || image.meta || (generation?.error ? { error: generation?.error } : '') || null,
            tags: normalizedTags.tags,
            tagIds: normalizedTags.tagIds,
            resources: image.resources ?? []
        };

        if (generation?.resources && generation.resources.length > 0) {
            if (!resultImage.meta) resultImage.meta = {};
            if (!resultImage.meta.civitaiResources) resultImage.meta.civitaiResources = [];
            generation.resources.forEach(resource => {
                resultImage.meta.civitaiResources.push({
                    modelId: resource.modelId,
                    versionName: resource.versionName,
                    modelName: resource.modelName,
                    modelType: resource.modelType,
                    baseModel: resource.baseModel,
                    modelVersionId: resource.modelVersionId,
                });
            });

            if (!resultImage.meta.baseModel) {
                const baseModel = generation.resources.find(model => model.modelType === 'Checkpoint')?.baseModel || generation.resources[0]?.baseModel || '';
                if (baseModel) resultImage.meta.baseModel = baseModel;
            }
        }

        return resultImage;
    }

    #parseComment(comment) {
        const result = {
            id: comment.id,
            createdAt: comment.createdAt,
            content: comment.content,
            modelId: comment.modelId ?? null,
            parentId: comment.parentId ?? null,
            threadId: comment.threadId ?? null,
            nsfw: comment.nsfw,
            replyCount: comment.replyCount ?? null,
            reactions: comment.reactions,
            user: CivitaiPublicAPI._prepareUserBlock(comment.user),
        };

        if (comment._count) result.commentsCount = comment._count.comments || 0;
        else if (result.replyCount) result.commentsCount = result.replyCount;
        if (comment.comments) result.comments = comment.comments.map(c => this.#parseComment(c));

        return result;
    }

    async fetchComments(options = {}) {
        const {
            limit = 8, // 0 ... ?
            cursor,
            entityId,
            entityType,
            sort = 'Newest',
            direction = 'forward',
            period = '',
        } = options;

        const input = {
            json: {
                // authed: true,
                cursor
            }
        };

        if (period) input.json.period = period;
        if (limit) input.json.limit = Math.min(limit, 100);
        input.json.sort = sort;
        input.json.direction = direction;
        input.json.entityId = +entityId;
        input.json.entityType = entityType;

        const data = await this.#getJSON({ route: 'commentv3.getSection', params: { input }, target: 'comments' });

        return {
            items: data.comments.map(c => this.#parseComment(c)),
            metadata: {
                nextCursor: data.nextCursor === -1 ? null : data.nextCursor
            }
        };
    }

    async fetchStickers(ids) {
        const input = {
            json: {
                // authed: true,
                ids
            }
        };

        const data = await this.#getJSON({ route: 'cosmetic.getSticker', params: { input }, target: 'stickers' });

        return data.map(s => {
            return {
                id: s.id,
                name: s.name,
                url: !s.url || s.url?.startsWith('https:') ? s.url : CivitaiPublicAPI._convertUrlIdToUrl({ urlId: s.url, type: 'image', itemId: s.id, width: 128 }),
                slug: s.slug,
                animated: s.animated,
            };
        });
    }

    async fetchComment(options = {}) {
        const {
            id,
            entityId,
            entityType,
            sort = 'Oldest',
        } = options;
        const input = {
            json: {
                // authed: true,
                commentId: Number(id),
                entityType,
                entityId,
                sort
            }
        };

        const data = await this.#getJSON({ route: 'commentv3.getThread', params: { input }, target: `comment (id: ${id})` });

        const comment = this.#parseComment(data.comment);
        if (!comment.comments) {
            const comments = data.replies?.comments;
            if (comments) comment.comments = comments.map(c => this.#parseComment(c));
        }

        return comment;
    }

    async fetchVotableTags(id, type) {
        const input = {
            json: {
                // authed: true,
                id: Number(id),
                type: type
            }
        };

        const tags = await this.#getJSON({ route: 'tag.getVotableTags', params: { input }, target: `tags (id: ${id}; type: ${type})` });

        return tags;
    }
}


// TODO: https://github.com/civitai/civitai/tree/main/src/pages/api/v1/comics need?
// TODO: Migrate this to the new architecture.
//       (Creating a controller for the navigation state will be problematic with this piece... of the massive class)
// TODO: Move button "Open CivitAI" to footer? or where? looks bad in current place.
class Controller {
    static api = EXTENSION_INSTALLED ? new CivitaiExtensionProxyAPI(CONFIG.api_url) : new CivitaiPublicAPI(CONFIG.api_url);
    static appElement = document.getElementById('app');
    static #devicePixelRatio = window.devicePixelRatio;
    static #errorTimer = null;
    static #pageNavigation = null; // This is necessary to ignore events that are no longer related to the current page (for example, after a long API load from an old page)
    static #activeVirtualScroll = [];
    static #page = null;
    static #state = {};

    static windowWidth = 0;
    static windowHeight = 0;

    static #preClickResults = {};
    static #cachedUserImages = new Map(); // try to reuse user profile images

    static #cache = {
        images: new Map(),          // images
        posts: new Map(),           // posts (in Set)
        postsInfo: new Map(),       // posts info
        models: new Map(),          // models
        articles: new Map(),        // articles
        collections: new Map(),     // collections
        modelVersions: new Map(),   // model versions
        stickers: new Map(),        // stickers in comments
        history: new Map(),         // History cache (for fast back and forth)
        badPosters: new Set()       // List of bad video poster urls (can't resolve poster)
    };
    static #models = {
        options: [
            'AuraFlow',
            'Chroma',
            'CogVideoX',
            'Flux.1 D',
            'Flux.1 Kontext',
            'Flux.1 Krea',
            'Flux.1 S',
            'Flux.2 D',
            'Flux.2 Klein 9B',
            'Flux.2 Klein 9B-base',
            'Flux.2 Klein 4B',
            'Flux.2 Klein 4B-base',
            'Flux.3 Klein',
            'Flux.3 Klein-base',
            'HiDream',
            'HiDream-O1',
            'Hunyuan 1',
            'Hunyuan Video',
            'Illustrious',
            'Kolors',
            'LTXV',
            'LTXV2',
            'LTXV 2.3',
            'LTXV 2.5',
            'Lumina',
            'Mochi',
            'NoobAI',
            'ODOR',
            'PixArt E',
            'PixArt a',
            'Playground v2',
            'Pony',
            'Pony V7',
            'Qwen',
            'Qwen 2.1',
            'Qwen 2.1 Turbo',
            'SD 1.4',
            'SD 1.5',
            'SD 1.5 Hyper',
            'SD 1.5 LCM',
            'SD 2.0',
            'SD 2.0 768',
            'SD 2.1',
            'SD 2.1 768',
            'SD 2.1 Unclip',
            'SD 3',
            'SD 3.5',
            'SD 3.5 Large',
            'SD 3.5 Large Turbo',
            'SD 3.5 Medium',
            'SDXL 0.9',
            'SDXL 1.0',
            'SDXL 1.0 LCM',
            'SDXL Distilled',
            'SDXL Hyper',
            'SDXL Lightning',
            'SDXL Turbo',
            'SVD',
            'SVD XT',
            'Stable Cascade',
            'Wan Video',
            'Wan Video 1.3B t2v',
            'Wan Video 14B i2v 480p',
            'Wan Video 14B i2v 720p',
            'Wan Video 14B t2v',
            'Wan Video 2.2 I2V-A14B',
            'Wan Video 2.2 T2V-A14B',
            'Wan Video 2.2 TI2V-5B',
            'ZImageTurbo',
            'ZImageBase',
            'Anima',
            'Anima Turbo',
            'Ernie',
            'Ernie Turbo',
            'ACE Audio',
            'Lens',
            'Lens Turbo',
            'Ideogram 4.0',
            'Ideogram 4.6', // No weights on civitai? https://huggingface.co/ideogram-ai/Ideogram-4.6-dev
            'Boogu',
            'Boogu Turbo',
            'Krea 2',
            'Krea 2 Turbo',
            // 'Krea 3', // no weights now (below in list)
            'MOSS Image',
            'MOSS Image Turbo',
            'Ming Image Design 0.1',
            'Ming Image Design Layer 0.1',
            'MageFlow',
            'MageFlow Turbo',
            'MiniMax H3',
            'MiniMax Music 3',
            'YuE2',
            'Fibo 2.0',
            'Fibo 2.0 Turbo',
            'MiniMax H3 Image',

            // 0 models on site
            // 'PolyGen',
            // 'Tripo',
            // 'Hunyuan3D',
            // 'Pixal3D',
            // 'Trellis.2',
            // 'Seed Audio',

            // API-only models
            'Wan Video 2.5 I2V',
            'Wan Video 2.5 T2V',
            'Wan Image 2.7',
            'Wan Video 2.7',
            'Wan Video 3.0',
            'HappyWan', // Wan Video 4.0
            'Qwen 2',
            'Qwen 3',
            'Vidu Q1',
            'Seedream',
            'Seedance',
            'Veo 3',
            'OpenAI',
            'Nano Banana',
            'Sora 2',
            'Kling',
            'HappyHorse',
            'Imagen4',
            'MAI',
            'Reve',
            'Grok',
            'Muse Image',
            'Muse Video',
            'Flux 3 Video',
            'Flux.3',
            'Ideogram 4.5',
            'Krea 3', // no weights now
            'Gemini Omni',
            'Sonilo',

            'Other'
        ],
        labels: {
            'SDXL 1.0': 'SDXL',
            AuraFlow: 'Aura Flow',
            ZImageTurbo: 'Z-Image Turbo',
            ZImageBase: 'Z-Image Base',
            'PixArt a': 'PixArt α',
            'PixArt E': 'PixArt Σ',
            'Wan Video 2.2 I2V-A14B': 'Wan 2.2 I2V A14B',
            'Wan Video 2.2 T2V-A14B': 'Wan 2.2 T2V A14B',
            'Wan Video 2.2 TI2V-5B': 'Wan 2.2 TI2V 5B',
            'Flux.2 Klein 9B-base': 'Flux.2 Klein 9B Base',
            'Flux.2 Klein 4B-base': 'Flux.2 Klein 4B Base',
            'Flux.3 Klein-base': 'Flux.3 Klein Base'
        },
        labels_short: {
            'SD 1.5 LCM': 'SD 1.5 LCM',
            'SD 1.5 Hyper': 'SD 1.5 H',
            'SD 2.1': 'SD 2.1',
            'SD 2.1 768': 'SD 2.1 768',
            'SD 3.5 Medium': 'SD 3.5 M',
            'SD 3.5 Large': 'SD 3.5 L',
            'SD 3.5 Large Turbo': 'SD 3.5 L T',
            'Flux.1 S': 'F1 S',
            'Flux.1 D': 'F1',
            'Flux.1 Krea': 'F1 Krea',
            'Flux.1 Kontext': 'F1 Ktxt',
            'Flux.2 D': 'F2',
            'Flux.2 Klein 9B': 'Klein 9B',
            'Flux.2 Klein 9B-base': 'Klein 9B',
            'Flux.2 Klein 4B': 'Klein 4B',
            'Flux.2 Klein 4B-base': 'Klein 4B',
            'Flux.3 Klein': 'F3 Klein',
            'Flux.3 Klein-base': 'F3 Klein',
            'Aura Flow': 'Aura',
            'SDXL 1.0': 'XL',
            'SDXL Turbo': 'XL T',
            'SDXL Lightning': 'XL Light',
            'SDXL Hyper': 'XL H',
            'PixArt α': 'PA α',
            'PixArt Σ': 'PA Σ',
            'Hunyuan 1': 'HY 1',
            'Hunyuan Video': 'HY Vid',
            'Illustrious': 'IL',
            'CogVideoX': 'Cog',
            'NoobAI': 'Noob',
            'Wan Video': 'Wan',
            'Wan Video 1.3B t2v': 'Wan 1.3B t2v',
            'Wan Video 14B t2v': 'Wan 14B t2v',
            'Wan Video 14B i2v 480p': 'Wan 14B i2v 480p',
            'Wan Video 14B i2v 720p': 'Wan 14B i2v 720p',
            'Wan Video 2.2 TI2V-5B': 'Wan 2.2 TI2V 5B',
            'Wan Video 2.2 I2V-A14B': 'Wan 2.2 I2V A14B',
            'Wan Video 2.2 T2V-A14B': 'Wan 2.2 T2V A14B',
            'Wan Video 2.5 T2V': 'Wan 2.5 T2V',
            'Wan Video 2.5 I2V': 'Wan 2.5 I2V',
            'HiDream': 'HiD',
            'HiDream-O1': 'HiD-O1',
            'ZImageTurbo': 'ZImage',
            'ZImageBase': 'ZImage',
            'MiniMax H3': 'H3',
            'MiniMax H3 Image': 'H3 Image',
            'MiniMax Music 3': 'H3 Music',
            'Ming Image Design 0.1': 'Ming 0.1',
            'Ming Image Design Layer 0.1': 'Ming 0.1 Layer',
            'MOSS Image': 'MOSS',
            'MOSS Image Turbo': 'MOSS',
        },
        tags: {
            'AuraFlow': ['image', 'weights', 'fal-ai', 'multilingual'],
            'Chroma': ['image', 'weights', 'uncensored', 'lodestones', 'community', 'multilingual'],
            'CogVideoX': ['video', 'weights', 'zhipu-ai', 'multilingual'],
            'Flux.1 D': ['image', 'weights', 'black-forest-labs', 'multilingual', 'dev', 'censored'],
            'Flux.1 Kontext': ['image', 'weights', 'black-forest-labs', 'multilingual', 'censored', 'edit'],
            'Flux.1 Krea': ['image', 'weights', 'black-forest-labs', 'multilingual', 'censored'],
            'Flux.1 S': ['image', 'weights', 'black-forest-labs', 'multilingual', 'schnell', 'censored'],
            'Flux.2 D': ['image', 'weights', 'black-forest-labs', 'multilingual', 'dev', 'censored', 'edit'],
            'Flux.2 Klein 9B': ['image', 'weights', 'black-forest-labs', 'multilingual', 'censored', 'edit'],
            'Flux.2 Klein 9B-base': ['image', 'weights', 'black-forest-labs', 'multilingual', 'censored', 'edit'],
            'Flux.2 Klein 4B': ['image', 'weights', 'black-forest-labs', 'multilingual', 'censored', 'edit'],
            'Flux.2 Klein 4B-base': ['image', 'weights', 'black-forest-labs', 'multilingual', 'censored', 'edit'],
            'Flux 3 Video': ['video', 'closed', 'black-forest-labs', 'censored', 'multilingual'],
            'Flux.3': ['image', 'closed', 'black-forest-labs', 'censored', 'multilingual', 'edit'],
            'Flux.3 Klein': ['image', 'weights', 'black-forest-labs', 'censored', 'multilingual', 'edit'],
            'Flux.3 Klein-base': ['image', 'weights', 'black-forest-labs', 'censored', 'multilingual', 'edit'],
            'HiDream': ['image', 'weights', 'hidream.ai', 'multilingual'],
            'HiDream-O1': ['image', 'weights', 'hidream.ai', 'multilingual', 'edit'],
            'Hunyuan 1': ['image', 'weights', 'tencent', 'multilingual'],
            'Hunyuan Video': ['video', 'weights', 'tencent', 'multilingual'],
            'Illustrious': ['image', 'weights', 'sdxl', 'community', 'uncensored'],
            'NoobAI': ['image', 'weights', 'sdxl', 'community', 'uncensored'],
            'Pony': ['image', 'weights', 'sdxl', 'community', 'uncensored'],
            'Pony V7': ['image', 'weights', 'auraflow', 'community', 'uncensored'],
            'Imagen4': ['image', 'closed', 'google', 'censored'],
            'Nano Banana': ['image', 'closed', 'google', 'censored', 'edit'],
            'Kolors': ['image', 'weights', 'sdxl', 'kuaishou', 'multilingual'],
            'LTXV': ['video', 'weights', 'lightricks', 'multilingual'],
            'Lumina': ['image', 'weights', 'multilingual'],
            'Mochi': ['video', 'weights', 'genmo', 'multilingual'],
            'ODOR': ['misc'], //
            'OpenAI': ['image', 'closed', 'openai', 'dalle', 'censored', 'multilingual', 'edit'],
            'PixArt E': ['image', 'weights', 'multilingual'],
            'PixArt a': ['image', 'weights', 'multilingual'],
            'Playground v2': ['image', 'weights', 'sdxl', 'playground-ai', 'multilingual'],
            'Qwen': ['image', 'weights', 'alibaba', 'multilingual', 'edit', 'layer'], // Note: edit - Qwen-Image-Edit, layer - Qwen-Image-Layered
            'Qwen 2': ['image', 'closed', 'censored', 'alibaba', 'multilingual', 'edit'],
            'Qwen 2.1': ['image', 'weights', 'alibaba', 'multilingual', 'layer', 'edit'],
            'Qwen 2.1 Turbo': ['image', 'weights', 'alibaba', 'multilingual', 'layer', 'edit'],
            'Qwen 3': ['image', 'closed', 'censored', 'alibaba', 'multilingual', 'edit'],
            'SD 1.4': ['image', 'weights', 'sd15', 'stability-ai', 'legacy'],
            'SD 1.5': ['image', 'weights', 'sd15', 'stability-ai'],
            'SD 1.5 Hyper': ['image', 'weights', 'sd15', 'stability-ai'],
            'SD 1.5 LCM': ['image', 'weights', 'sd15', 'stability-ai'],
            'SD 2.0': ['image', 'weights', 'sd2', 'stability-ai', 'legacy', 'censored'],
            'SD 2.0 768': ['image', 'weights', 'sd2', 'stability-ai', 'legacy', 'censored'],
            'SD 2.1': ['image', 'weights', 'sd2', 'stability-ai', 'legacy', 'censored'],
            'SD 2.1 768': ['image', 'weights', 'sd2', 'stability-ai', 'legacy', 'censored'],
            'SD 2.1 Unclip': ['image', 'weights', 'sd2', 'stability-ai', 'legacy', 'censored'],
            'SD 3': ['image', 'weights', 'sd3', 'stability-ai', 'censored'],
            'SD 3.5': ['image', 'weights', 'sd3', 'stability-ai', 'censored', 'multilingual'],
            'SD 3.5 Large': ['image', 'weights', 'sd3', 'stability-ai', 'censored', 'multilingual'],
            'SD 3.5 Large Turbo': ['image', 'weights', 'sd3', 'stability-ai', 'censored', 'multilingual'],
            'SD 3.5 Medium': ['image', 'weights', 'sd3', 'stability-ai', 'censored', 'multilingual'],
            'SDXL 0.9': ['image', 'weights', 'sdxl', 'stability-ai', 'legacy'],
            'SDXL 1.0': ['image', 'weights', 'sdxl', 'stability-ai'],
            'SDXL 1.0 LCM': ['image', 'weights', 'sdxl', 'stability-ai'],
            'SDXL Distilled': ['image', 'weights', 'sdxl', 'stability-ai'],
            'SDXL Hyper': ['image', 'weights', 'sdxl', 'stability-ai'],
            'SDXL Lightning': ['image', 'weights', 'sdxl', 'stability-ai'],
            'SDXL Turbo': ['image', 'weights', 'sdxl', 'stability-ai'],
            'SVD': ['video', 'weights', 'stability-ai', 'legacy'],
            'SVD XT': ['video', 'weights', 'stability-ai'],
            'Seedream': ['image', 'closed', 'censored', 'bytedance', 'multilingual', 'layer', 'edit'],
            'Sora 2': ['video', 'closed', 'openai', 'censored', 'multilingual'],
            'Stable Cascade': ['image', 'weights', 'cascade', 'stability-ai'],
            'Veo 3': ['video', 'closed', 'google', 'censored', 'multilingual'],
            'Wan Video': ['video', 'weights', 'alibaba', 'multilingual', 'uncensored'],
            'Wan Video 1.3B t2v': ['video', 'weights', 'alibaba', 't2v', 'multilingual', 'uncensored'],
            'Wan Video 14B i2v 480p': ['video', 'weights', 'alibaba', 'i2v', 'multilingual', 'uncensored'],
            'Wan Video 14B i2v 720p': ['video', 'weights', 'alibaba', 'i2v', 'multilingual', 'uncensored'],
            'Wan Video 14B t2v': ['video', 'weights', 'alibaba', 't2v', 'multilingual', 'uncensored'],
            'Wan Video 2.2 I2V-A14B': ['video', 'weights', 'alibaba', 'i2v', 'multilingual', 'uncensored'],
            'Wan Video 2.2 T2V-A14B': ['video', 'weights', 'alibaba', 't2v', 'multilingual', 'uncensored'],
            'Wan Video 2.2 TI2V-5B': ['video', 'weights', 'alibaba', 'i2v', 't2v', 'multilingual', 'uncensored'],
            'Wan Video 2.5 I2V': ['video', 'closed', 'alibaba', 'i2v', 'multilingual', 'censored'],
            'Wan Video 2.5 T2V': ['video', 'closed', 'alibaba', 't2v', 'multilingual', 'censored'],
            'Wan Image 2.7': ['image', 'closed', 'alibaba', 'multilingual', 'censored', 'edit'],
            'Wan Video 2.7': ['video', 'closed', 'alibaba', 't2v', 'i2v', 'r2v', 'multilingual', 'censored', 'edit'],
            'Wan Video 3.0': ['video', 'closed', 'alibaba', 't2v', 'i2v', 'r2v', 'multilingual', 'censored', 'edit'],
            'HappyWan': ['video', 'closed', 'alibaba', 't2v', 'i2v', 'r2v', 'multilingual', 'censored', 'edit'],
            'ZImageTurbo': ['image', 'weights', 'alibaba', 'tongyi-mai', 'multilingual'],
            'ZImageBase': ['image', 'weights', 'alibaba', 'tongyi-mai', 'multilingual'],
            'Anima': ['image', 'weights', 'cosmos', 'circlestone-labs', 'uncensored'],
            'Anima Turbo': ['image', 'weights', 'cosmos', 'circlestone-labs', 'uncensored'],
            'Kling': ['video', 'closed', 'kuaishou', 'multilingual', 'censored'],
            'Vidu Q1': ['video', 'closed', 'shengshu', 'multilingual', 'censored'],
            'Seedance': ['video', 'closed', 'bytedance', 'multilingual', 'censored'],
            'LTXV2': ['video', 'weights', 'lightricks', 'multilingual'],
            'LTXV 2.3': ['video', 'weights', 'lightricks', 'multilingual'],
            'LTXV 2.5': ['video', 'weights', 'lightricks', 'multilingual'],
            'Ernie': ['image', 'weights', 'baidu', 'multilingual'],
            'Ernie Turbo': ['image', 'weights', 'baidu', 'multilingual'],
            'ACE Audio': ['audio', 'weights', 'ace-studio', 'stepfun', 'multilingual'],
            'HappyHorse': ['video', 'closed', 'censored', 'alibaba', 'multilingual'],
            'Lens': ['image', 'weights', 'microsoft', 'multilingual'],
            'Lens Turbo': ['image', 'weights', 'microsoft', 'multilingual'],
            'Krea 2': ['image', 'weights', 'krea.ai', 'uncensored', 'multilingual'], // Note: Krea 2 uncensored by community
            'Krea 2 Turbo': ['image', 'weights', 'krea.ai', 'uncensored', 'multilingual'],
            'Krea 3': ['image', 'closed', 'censored', 'krea.ai', 'multilingual', 'edit'], // no weights
            'MAI': ['image', 'closed', 'censored', 'microsoft', 'multilingual', 'edit'],
            'Ideogram 4.0': ['image', 'weights', 'censored', 'multilingual'],
            'Ideogram 4.6': ['image', 'weights', 'censored', 'multilingual', 'edit'],
            'Ideogram 4.5': ['image', 'closed', 'censored', 'multilingual', 'edit'],
            'Boogu': ['image', 'weights', 'boogu-team', 'uncensored', 'multilingual', 'edit'],
            'Boogu Turbo': ['image', 'weights', 'boogu-team', 'uncensored', 'multilingual', 'edit'],
            'Reve': ['image', 'closed', 'reve-ai', 'censored', 'multilingual', 'edit'],
            'MageFlow': ['image', 'weights', 'microsoft', 'censored', 'multilingual', 'edit'],
            'MageFlow Turbo': ['image', 'weights', 'microsoft', 'censored', 'multilingual', 'edit'],
            'MiniMax H3': ['video', 'weights', 'minimax', 'uncensored', 'multilingual'],
            'MiniMax Music 3': ['audio', 'weights', 'minimax', 'uncensored', 'multilingual'],
            'Muse Image': ['image', 'closed', 'meta', 'censored', 'multilingual', 'edit'],
            'Muse Video': ['video', 'closed', 'meta', 'censored', 'multilingual', 'edit'],
            'Grok': ['image', 'closed', 'xai', 'censored', 'multilingual', 'edit'],
            'YuE2': ['audio', 'weights', 'm-a-p', 'multilingual'],
            'Ming Image Design 0.1': ['image', 'weights', 'inclusionai', 'multilingual', 'layer', 'edit'],
            'Ming Image Design Layer 0.1': ['image', 'weights', 'inclusionai', 'multilingual', 'layer'],
            'Sonilo': ['audio', 'closed', 'censored', 'sonilo-inc', 'multilingual'],
            'MOSS Image': ['image', 'weights', 'openmoss', 'uncensored', 'multilingual'],
            'MOSS Image Turbo': ['image', 'weights', 'openmoss', 'uncensored', 'multilingual'],
            'Fibo 2.0': ['image', 'weights', 'briaai', 'uncensored', 'multilingual', 'edit'],
            'Fibo 2.0 Turbo': ['image', 'weights', 'briaai', 'uncensored', 'multilingual', 'edit'],
            'Gemini Omni': ['video', 'closed', 'censored', 'google', 'multilingual'],
            'MiniMax H3 Image': ['image', 'weights', 'minimax', 'uncensored', 'multilingual', 'edit'],
            'Other': ['misc']
        },
        collapse: {
            // Turbo / distilled
            'Anima': ['Anima', 'Anima Turbo'],
            'Boogu': ['Boogu', 'Boogu Turbo'],
            'Ernie': ['Ernie', 'Ernie Turbo'],
            'Fibo 2.0': ['Fibo 2.0', 'Fibo 2.0 Turbo'],
            'Krea 2': ['Krea 2', 'Krea 2 Turbo'],
            'Lens': ['Lens', 'Lens Turbo'],
            'MageFlow': ['MageFlow', 'MageFlow Turbo'],
            'MOSS Image': ['MOSS Image', 'MOSS Image Turbo'],
            'Qwen 2.1': ['Qwen 2.1', 'Qwen 2.1 Turbo'],
            'SD 1.5': ['SD 1.5', 'SD 1.5 Hyper', 'SD 1.5 LCM'],
            'SD 3.5 Large': ['SD 3.5 Large', 'SD 3.5 Large Turbo'],
            'SDXL 1.0': [
                'SDXL 1.0',
                'SDXL 1.0 LCM',
                'SDXL Distilled',
                'SDXL Hyper',
                'SDXL Lightning',
                'SDXL Turbo',
            ],
            'ZImageBase': ['ZImageBase', 'ZImageTurbo'],

            // "undistilled base + step-distilled"
            'Flux.2 Klein 4B': ['Flux.2 Klein 4B', 'Flux.2 Klein 4B-base'],
            'Flux.2 Klein 9B': ['Flux.2 Klein 9B', 'Flux.2 Klein 9B-base'],
            'Flux.3 Klein': ['Flux.3 Klein', 'Flux.3 Klein-base'],
        },
        collapseHideList: new Set() // filled from list above later
    };
    static #types = {
        options: [
            'Checkpoint',
            'TextualInversion',
            'Hypernetwork',
            'AestheticGradient',
            'LORA',
            'LoCon',
            'DoRA',
            'Controlnet',
            'Upscaler',
            'MotionModule',
            'VAE',
            'TextEncoder',
            'UNet',
            'CLIPVision',
            'Poses',
            'Wildcards',
            'Workflows',
            'ComfyWorkflows',
            'Detection',
            'VisionLanguage',
            'CLIP',
            'LLM',
            'Other'
        ],
        labels: {
            TextualInversion: 'Textual Inversion',
            AestheticGradient: 'Aesthetic Gradient',
            MotionModule: 'Motion',
            TextEncoder: 'Text Encoder',
            CLIPVision: 'CLIP Vision',
            ComfyWorkflows: 'Comfy Workflows',
            VisionLanguage: 'Vision Language',
            Controlnet: 'ControlNet'
        },
    };
    static #nsfwLevels = {
        sort: [
            { minLevel: 32, string: 'Blocked' },
            { minLevel: 16, string: 'X' },
            { minLevel: 8, string: 'X' },
            { minLevel: 4, string: 'Mature' },
            { minLevel: 2, string: 'Soft' },
            { minLevel: 0, string: 'None' }
        ],
        string: {
            32: 'Blocked',
            16: 'X',
            8: 'X',
            4: 'Mature',
            2: 'Soft',
            0: 'None'
        }
    };
    static #listFilters = {
        nsfwOptions: [ 'None', 'Soft', 'Mature', 'X', 'XXX' ],
        periodOptions: [ 'AllTime', 'Year', 'Month', 'Week', 'Day' ],
        checkpointTypes: [ 'All', 'Trained', 'Merge' ],
        imagesTypeOptions: [ 'image', 'video', 'audio' ],
        sortModels: [ 'Highest Rated', 'Most Downloaded', 'Most Liked', 'Most Discussed', 'Most Collected', 'Most Images', 'Newest', 'Oldest' ],
        sortImages: [ 'Most Reactions', 'Most Comments', 'Most Collected', 'Newest', 'Oldest' ], // 'Random': Random sort requires a collectionId
        sortArticles: [ 'Most Bookmarks', 'Most Reactions', 'Most Comments', 'Most Collected', 'Newest', 'Recently Updated' ],
        browsingLevels: {
            'None': 1,
            'Soft': 2,
            'Mature': 4,
            'X': 16,
            'XXX': 32
        },
        genLabels: (options, langPath, fallbackLabels = {}) => {
            const lang = langPath ? window.languagePack?.text?.[langPath] ?? {} : {};
            return Object.fromEntries(options.map(v => [ v, lang[v] ?? fallbackLabels[v] ?? v ]));
        }
    };

    static #regex = {
        urlModels: /\/models\/(\d+)/i,              // get model id from civ url
        urlImages: /\/images\/(\d+)/i,              // get image id from civ url
        urlPosts: /\/posts\/(\d+)/i,                // get post id from civ url
        urlArticles: /\/articles\/(\d+)/i,          // get article id from civ url
        urlCollections: /\/collections\/(\d+)/i,    // get collection id from civ url
        urlParamWidth: /\/width=\d+\//,             // /width=NUMBER/
        urlParamAnimFalse: /anim=false,?/,          // anim=false, or anim=false
        urlEndsOnMp4: /.mp4$/,                      // ends on .mp4
        emojiRegex: /\p{Emoji_Presentation}|\p{Extended_Pictographic}|\u200d|\ufe0f/gu, // any emoji
    };

    static #pages = [
        { // #home
            match: ({ pageId, params }) => pageId === '#home',
            goto: ({ pageId, params }) => {
                if (params.url) return this.openFromCivitUrl(params.url);
                return this.gotoHome();
            }
        },
        { // #models
            match: ({ pageId, params }) => pageId === '#models',
            goto: ({ pageId, params }) => {
                if (params.hash) return this.gotoModelByHash(params.hash);
                if (params.model) return this.gotoModel(params.model, params.version, params);
                return this.gotoModels({
                    ...params,
                    tag: params.tag,
                    query: params.query,
                    collectionId: params.collection,
                    username: params.username || params.user
                });
            },
            prepare: ({ pageId, params }) => {
                if (params.hash) {
                    if (this.#cache.modelVersions.has(params.hash)) return { key: null, promise: null };
                    return {
                        key: params.hash,
                        promise: this.api.fetchModelVersionInfo(params.hash, true)
                    };
                }

                if (params.model) {
                    if (this.#cache.models.has(`${params.model}`)) return { key: null, promise: null };
                    return {
                        key: params.model,
                        promise: this.api.fetchModelInfo(params.model)
                    };
                }

                const query = this.#buildModelsQuery(params);

                return {
                    key: JSON.stringify(query),
                    promise: this.api.fetchModels(query)
                };
            }
        },
        { // #articles
            match: ({ pageId, params }) => pageId === '#articles',
            goto: ({ pageId, params }) => {
                if (params.article) return this.gotoArticle(params.article);
                return this.gotoArticles({
                    ...params,
                    tag: params.tag,
                    username: params.username,
                    collectionId: params.collection,
                });
            },
            prepare: ({ pageId, params }) => {
                if (params.article) {
                    if (this.#cache.articles?.has(`${params.article}`)) return { key: null, promise: null };
                    return {
                        key: params.article,
                        promise: this.api.fetchArticle(Number(params.article))
                    };
                }

                const query = this.#buildArticlesQuery(params);

                return {
                    key: JSON.stringify(query),
                    promise: this.api.fetchArticles(query)
                };
            }
        },
        { // #images
            match: ({ pageId, params }) => pageId === '#images',
            goto: ({ pageId, params }) => {
                if (params.collection) return this.gotoCollection(params.collection);

                if (params.image) return this.gotoImage(params.image, params.nsfw);

                if (EXTENSION_INSTALLED && params.post) return this.gotoPost(params.post);

                if (
                    params.model ||
                    params.modelversion ||
                    params.collection ||
                    params.username ||
                    params.userId ||
                    params.user ||
                    params.post
                ) {
                    return this.gotoImages({
                        ...params,
                        userId: params.userId,
                        modelId: params.model,
                        modelVersionId: params.modelversion,
                        collectionId: params.collection,
                        username: params.username || params.user,
                        postId: params.post
                    });
                }

                return this.gotoImages({...params});
            },
            prepare: ({ pageId, params }) => {
                if (params.collection && !this.#cache.collections.has(`${params.collection}`)) {
                    return {
                        key: params.collection,
                        promise: this.api.fetchCollectionInfo(params.collection)
                    };
                }

                if (EXTENSION_INSTALLED && params.post && !this.#cache.postsInfo.has(`${params.post}`)) {
                    return {
                        key: params.post,
                        promise: this.api.fetchPostInfo(params.post)
                    };
                }

                if (params.image && !this.#cache.images.has(`${params.image}`)) {
                    return {
                        key: params.image,
                        promise: this.api.fetchImageMeta(params.image, params.nsfw)
                    };
                }

                const query = this.#buildImagesQuery(params);

                return {
                    key: JSON.stringify(query),
                    promise: this.api.fetchImages(query)
                };
            }
        }
    ];
    static #civUrlRules = [
        { // models
            match: ({ url, params }) => url.pathname.startsWith('/models/'),
            parse: ({ url, params }) => {
                params.modelId = url.pathname.match(this.#regex.urlModels)?.[1] ?? null;
            },
            toLocal: ({ url, params }) => {
                if (!params.modelId) return null;
                let localUrl = `#models?model=${params.modelId}`;
                if (params.modelVersionId) localUrl += `&version=${params.modelVersionId}`;
                return localUrl;
            }
        },
        { // images
            match: ({ url, params }) => url.pathname.startsWith('/images/'),
            parse: ({ url, params }) => {
                params.imageId = url.pathname.match(this.#regex.urlImages)?.[1] ?? null;
            },
            toLocal: ({ url, params }) => params.imageId ? `#images?image=${params.imageId}` : null
        },
        { // posts
            match: ({ url, params }) => url.pathname.startsWith('/posts/'),
            parse: ({ url, params }) => {
                params.postId = url.pathname.match(this.#regex.urlPosts)?.[1] ?? null;
            },
            toLocal: ({ url, params }) => params.postId ? `#images?post=${params.postId}` : null
        },
        { // articles
            match: ({ url, params }) => url.pathname.startsWith('/articles/'),
            parse: ({ url, params }) => {
                params.articleId = url.pathname.match(this.#regex.urlArticles)?.[1] ?? null;
            },
            toLocal: ({ url, params }) => params.articleId ? `#articles?article=${params.articleId}` : null
        },
        { // collections
            match: ({ url, params }) => url.pathname.startsWith('/collections/'),
            parse: ({ url, params }) => {
                params.collectionId = url.pathname.match(this.#regex.urlCollections)?.[1] ?? null;
            },
            toLocal: ({ url, params }) => params.collectionId ? `#images?collection=${params.collectionId}` : null
        }
    ];

    static {
        const collapse = this.#models.collapse;
        const list = this.#models.collapseHideList;
        for (const key in collapse) {
            for (const k of collapse[key]) {
                if (!collapse[k]) list.add(k);
            }
        }
    }

    static updateMainMenu() {
        const menu = document.querySelector('#main-menu .menu');

        const updateMenuItemLabel = (href, label) => {
            const item = menu.querySelector(`a[href="${href}"]`);
            if (!item) return;
            item.textContent = label;
            item.setAttribute('data-draggable-title', this.#prepareTitle(label));
        };

        updateMenuItemLabel('#home', window.languagePack?.text?.home ?? 'Home');
        updateMenuItemLabel('#models', window.languagePack?.text?.models ?? 'Models');
        updateMenuItemLabel('#articles', window.languagePack?.text?.articles ?? 'Articles');
        updateMenuItemLabel('#images', window.languagePack?.text?.images ?? 'Images');

        const dropContainerTitleElement = document.querySelector('#drop-link-container .drop-wrap span');
        if (dropContainerTitleElement) dropContainerTitleElement.textContent = window.languagePack?.text?.dragAndDrop ?? 'Drop a CivitAI link here to open in lite mode';
    }

    static gotoPage(page, savedState) {
        // Do nothing if the transition was processed somewhere else
        if (this.#state.id && this.#state.id === savedState?.id) return;

        if (!page || page[0] !== '#') page = '#home';
        this.#page = page;

        const [ pageId, paramString ] = page.split('?') ?? [];
        this.#setTitle();

        // Clear cache records created after the current new transition
        if (this.#state && (!savedState || Date.now() - savedState.id < 10)) {
            for (const id of this.#cache.history.keys()) {
                if (id > this.#state.id) {
                    this.#cache.history.delete(id);
                }
            }
        }

        if (typeof savedState === 'object' && !Array.isArray(savedState)) this.#state = {...savedState};
        else this.#state = {};
        if (!this.#state.id) this.#state.id = Date.now();
        if (!this.#cache.history.has(this.#state.id)) this.#cache.history.set(this.#state.id, {});

        const navigationState = copyThis(this.#state);

        this.#clearVirtualScroll();
        this.#cachedUserImages = new Map(); // Clear the avatar pool during navigation (it is only needed when scrolling through the list of models)
        this.#pageNavigation = Date.now();
        this.#devicePixelRatio = Math.round(window.devicePixelRatio * 100) / 100;

        this.appElement.querySelectorAll('video').forEach(el => el.pause());
        this.appElement.querySelectorAll('.autoplay-observed').forEach(disableAutoPlayOnVisible);
        this.appElement.querySelectorAll('.inviewport-observed').forEach(onTargetInViewportClearTarget);
        cleanupDetachedObservers(); // here, otherwise it breaks virtual descriptions (pictures in them)
        document.getElementById('tooltip')?.remove();
        document.getElementById('page-loading-bar')?.remove();
        this.appElement.classList.add('page-loading');
        insertElement('div', document.body, { id: 'page-loading-bar' });
        this.appElement.setAttribute('data-page', pageId);
        if (paramString) this.appElement.setAttribute('data-params', paramString);
        else this.appElement.removeAttribute('data-params');
        document.querySelector('#main-menu .menu a.active')?.classList.remove('active');
        if (pageId) document.querySelector(`#main-menu .menu a[href="${pageId}"]`)?.classList.add('active');

        // TODO: add transition animation
        const processNavigation = (result, loaded = false) => {
            if (result.element) {
                document.getElementById('tooltip')?.remove();
                this.appElement.textContent = '';
                this.appElement.appendChild(result.element);

                const header = document.getElementsByTagName('header')[0];
                const dataFormatStart = header?.classList.contains('header-mini') ? 'mini' : null;
                if (result.headerFormat === 'mini') header?.classList.add('header-mini');
                else header?.classList.remove('header-mini');

                if (header && dataFormatStart !== (result.headerFormat ?? null) && !document.body.classList.contains('page-scrolled')) {
                    const keyframes = result.headerFormat === 'mini' ? { transform: [ 'translateY(1em)', 'translateY(0)' ] } : { transform: [ 'translateY(-1em)', 'translateY(0)' ] };
                    animateElement(header, {
                        keyframes,
                        duration: 200,
                        easing: 'ease-out'
                    });
                }

                const footer = document.getElementsByTagName('footer')[0];
                if (result.footerBehavior === 'static') footer?.classList.add('footer-static');
                else footer?.classList.remove('footer-static');
            }
            if (result.title !== undefined) this.#setTitle(result.title);

            if (!loaded) return;

            hideTimeError();

            document.getElementById('page-loading-bar')?.remove();
            this.appElement.classList.remove('page-loading');
            this.onScrollFromNavigation(navigationState);
        };

        const finishPageLoading = (result = {}, deep = 0) => {
            if (navigationState.id !== this.#state.id || deep >= 10) return hideTimeError();

            let loaded = true;
            if (result.promise instanceof Promise) {
                loaded = false;
                result.promise
                    .then(r => finishPageLoading(r, deep + 1))
                    .catch(error => {
                        if (navigationState.id !== this.#state.id) return hideTimeError();
                        const errorPage = this.#gotoError(error);
                        finishPageLoading(errorPage, deep + 1);
                    });
            }

            processNavigation(result, loaded);
            this.#preClickResults = {};
        };

        // Clear all errors and prepare new timer
        if (this.#errorTimer) clearTimeout(this.#errorTimer);
        document.getElementById('error-timeout')?.remove();
        const showTimeOutError = () => {
            this.#errorTimer = null;
            const errorContainer = createElement('div', { id: 'error-timeout' });
            const textTemplate = window.languagePack?.errors?.no_response ?? "Something is wrong, loading shouldn't take so long... You can check the developer console (Ctrl + Shift + I) and the API status: {{api-status}}";
            const parts = textTemplate.split('{{api-status}}');

            if (parts[0]) errorContainer.appendChild(document.createTextNode(parts[0]));
            insertElement('a', errorContainer, { class: 'external-link', href: CONFIG.api_status_url, target: '_blank' }, 'CivitaAI API Status');
            if (parts[1]) errorContainer.appendChild(document.createTextNode(parts[1]));

            document.querySelector('body header').appendChild(errorContainer);
        };

        const hideTimeError = () => {
            if (navigationState.id !== this.#state.id) return;

            if (this.#errorTimer) {
                clearTimeout(this.#errorTimer);
                this.#errorTimer = null;
            }
            document.getElementById('error-timeout')?.remove();
        };

        this.#errorTimer = setTimeout(showTimeOutError, CONFIG.timeOut);

        let result;
        const params = parseParams(paramString) || {};
        for (const page of this.#pages) {
            if (page.match({ pageId, params })) {
                try {
                    result = page.goto({ pageId, params });
                } catch (error) {
                    console.error(error);
                    result = this.#gotoError(error);
                }
                break;
            }
        }

        finishPageLoading(result);
    }

    static preparePage(page) {
        // Start downloading or retrieving from cache in advance,
        // because after pressing it is highly likely that a click will occur...
        const [ pageId, paramString ] = page?.split('?') ?? [];
        this.#preClickResults = {};

        let key = null, promise = null;
        const params = parseParams(paramString) || {};
        for (const page of this.#pages) {
            if (page.match({ pageId, params })) {
                ({ key, promise } = page.prepare?.({ pageId, params }) ?? { key: null, promise: null });
                break;
            }
        }

        if (key !== null && promise instanceof Promise) {
            this.#preClickResults[key] = promise;
            promise.then(result => {
                if (this.#preClickResults[key] === promise) {
                    this.#preClickResults[`${key}-result`] = result;
                }
            }).catch(() => {});
        }
    }

    static #gotoError(error, fallbackMessage = 'Error') {
        console.error('Error:', error?.message ?? error);
        const appContent = createElement('div', { class: 'app-content error-page' });
        appContent.appendChild(this.#genErrorPage(error?.message ?? fallbackMessage));

        // Open in CivitAI
        const civitaiUrl = this.createCivitUrl();
        if (civitaiUrl) insertElement('a', appContent, { href: civitaiUrl, target: '_blank', class: 'link-button link-open-civitai external-link'}, window.languagePack?.text?.openOnCivitAI ?? 'Open CivitAI');

        return { element: appContent, title: window.languagePack?.errors?.error ?? 'Error' };
    }

    static #addVirtualScroll(virtualScroll) {
        const { onScroll = null, onResize = null, readScroll = null, readResize = null, restoreState = null } = virtualScroll.getCallbacks();
        this.#activeVirtualScroll.push({
            id: virtualScroll.id,
            virtualScroll,
            restoreState,
            readScroll,
            readResize,
            onScroll,
            onResize
        });
    }

    static #clearVirtualScroll() {
        this.#activeVirtualScroll.forEach(item => {
            item.virtualScroll.destroy({ preventRemoveItemsFromDOM: true });
        });
        this.#activeVirtualScroll = [];
    }

    static gotoHome() {
        const fragment = new DocumentFragment();
        const searchLang = window.languagePack?.temp?.home?.search ?? {};
        const searchWrap = insertElement('div', fragment, { class: 'app-content main-search-container' });
        const searchContainer = insertElement('div', searchWrap, { class: 'main-search' });
        const searchInput = insertElement('input', searchContainer, { id: 'main-search-input', type: 'text', placeholder: searchLang.placeholder ?? 'Search using CivitAI API...', role: 'search', autocomplete: 'off' });
        const searchButton = insertElement('button', searchContainer, { class: 'search-button' });
        searchButton.appendChild(getIcon('search'));
        insertElement('div', searchContainer, { class: 'main-search-bar' });
        const searchResultsContainer = insertElement('div', searchContainer, { class: 'search-results' });

        let searchTimer = null, searchQuery = null;
        const hashSizes = [ 8, 10, 12, 64 ];
        const renderResults = results => {
            if (!results.length && searchQuery) results.push({ icon: 'cross', title: searchLang.noResults ?? 'No results found' });

            const fragment = new DocumentFragment();
            results.forEach(item => {
                const el = insertElement((item.href ? 'a' : 'div'), fragment, { class: 'search-result-item' });
                if (item.href) el.setAttribute('href', item.href);
                if (item.media) {
                    const mediaElement = this.#genMediaElement({ media: item.media, width: 96, target: 'model-preview', decoding: 'auto', loading: 'auto', autoplay: false });
                    el.appendChild(mediaElement);
                } else if (item.image) insertElement('img', el, { alt: ' ', src: item.image });
                else if (item.icon) el.appendChild(getIcon(item.icon));
                insertElement('span', el, undefined, item.title);
                if (item.typeBadge) insertElement('div', el, { class: 'badge' }, item.typeBadge);
            });

            hideLoading();
            searchResultsContainer.textContent = '';
            searchResultsContainer.appendChild(fragment);
            searchResultsContainer.style.setProperty('--count', results.length);
        };
        const showLoading = () => {
            searchContainer.classList.add('search-loading');
        };
        const hideLoading = () => {
            searchContainer.classList.remove('search-loading');
        };
        const doSearch = () => {
            searchTimer = null;

            const q = searchInput.value.trim();
            if (q === searchQuery) return;
            searchQuery = q;

            const results = [];
            const promises = [];

            // try convert url
            const qUrl = toURL(q);
            if (qUrl) {
                try {
                    if (!CONFIG.civitai_origins.has(qUrl.origin)) throw Error('Unknown origin');

                    const { localUrl: redirectUrl, params } = this.parseCivUrl(qUrl);

                    if (!redirectUrl) throw new Error('Unknown url');
                    let promise;

                    if (qUrl.pathname.startsWith('/models/')) {
                        if (!params.modelId) throw new Error('There is no model id in the link');
                        if (params.modelVersionId) {
                            promise = this.api.fetchModelVersionInfo(params.modelVersionId).then(version => {
                                const previewMedia = version?.images?.find(media => media.nsfwLevel <= SETTINGS.browsingLevel);
                                const title = version.model?.name ? `${version.model?.name} (${version.name})` : version.name ?? redirectUrl;
                                results.push({ media: previewMedia, image: CONFIG.logo, href: redirectUrl, title, typeBadge: version.model?.type ?? window.languagePack?.text?.model ?? 'Model' });
                            });
                        } else {
                            promise = this.api.fetchModelInfo(params.modelId).then(model => {
                                const previewMedia = model?.modelVersions?.[0]?.images?.find(media => media.nsfwLevel <= SETTINGS.browsingLevel);
                                const title = model.name ?? redirectUrl;
                                results.push({ media: previewMedia, image: CONFIG.logo, href: redirectUrl, title, typeBadge: model.type ?? window.languagePack?.text?.model ?? 'Model' });
                            });
                        }
                    } else if (qUrl.pathname.startsWith('/images/')) {
                        if (!params.imageId) throw new Error('There is no image id in the link');
                        promise = this.api.fetchImageMeta(params.imageId).then(media => {
                            const title = window.languagePack?.text?.image ?? 'Image';
                            results.push({ media, image: CONFIG.logo, href: redirectUrl, title, typeBadge: title });
                        });
                    } else if (qUrl.pathname.startsWith('/posts/')) {
                        if (!params.postId) throw new Error('There is no post id in the link');
                        const title = window.languagePack?.text?.post ?? 'Post';
                        results.push({ image: CONFIG.logo, href: redirectUrl, title, typeBadge: title });
                    } else if (qUrl.pathname.startsWith('/articles/')) {
                        if (!params.articleId) throw new Error('There is no article id in the link');
                        promise = this.api.fetchArticle(params.articleId).then(article => {
                            const typeBadge = window.languagePack?.text?.article ?? 'Article';
                            results.push({ media: article.coverImage, image: CONFIG.logo, href: redirectUrl, title: article.title, typeBadge });
                        });
                    }

                    if (promise) promises.push(promise);

                    if (!promises.length && !results.length) results.push({ icon: 'cross', title: searchLang.linkNotSupported ?? 'This link is not supported' });

                    if (promises.length) {
                        showLoading();
                        Promise.allSettled(promises).then(() => q === searchQuery ? renderResults(results) : null);
                    } else renderResults(results);

                    return;
                } catch (_) {
                    results.push({ icon: 'cross', title: searchLang.linkNotSupported ?? 'This link is not supported' });
                    renderResults(results);
                    return;
                }

            }

            // try search by hash
            if (!q.includes(':') && hashSizes.some(n => q.length === n)) {
                const baseHash = q.toUpperCase();
                const processVersion = version => {
                    if (!version) return;
                    const url = `#models?model=${version.modelId}&version=${version.id}`;
                    const title = version.model?.name ? `${version.model?.name} (${version.name})` : version.name ?? url;
                    const previewMedia = version.images?.find(media => media.nsfwLevel <= SETTINGS.browsingLevel);
                    results.push({ media: previewMedia, image: CONFIG.logo, href: url, title, typeBadge: version.model?.type });
                };
                if (this.#cache.modelVersions.has(baseHash)) processVersion(this.#cache.modelVersions.get(baseHash));
                else {
                    const promise = this.api.fetchModelVersionInfo(q, true)
                    .then(processVersion)
                    .catch(() => {
                        if (q.length < 10) return;
                        const AutoV2 = q.substring(0, 10);
                        if (this.#cache.modelVersions.has(AutoV2)) {
                            processVersion(this.#cache.modelVersions.get(AutoV2));
                            return;
                        }

                        return this.api.fetchModelVersionInfo(AutoV2, true).then(info => {
                            if (!info?.files?.some(file => file.hashes?.SHA256?.toUpperCase().startsWith(baseHash))) return;

                            if (!this.#cache.modelVersions.has(AutoV2)) this.#cache.modelVersions.set(AutoV2, info);
                            processVersion(info);
                        }).catch(() => null);
                    });
                    promises.push(promise);
                }
            }

            // try search via query (if normal length)
            if (q.length > 1 && (q.length < 64 || q.indexOf(':') !== -1)) {
                // TODO: search
                if (!promises.length && !results.length) results.push({ icon: 'wrench', title: searchLang.wipPlaceholder ?? '[WIP] In development, so far only link conversion and hash search' })
            }

            if (promises.length) {
                showLoading();
                Promise.allSettled(promises).then(() => q === searchQuery ? renderResults(results) : null);
            }
            else renderResults(results);
        };
        searchInput.addEventListener('input', () => {
            if (searchTimer) clearTimeout(searchTimer);
            else {
                searchResultsContainer.textContent = '';
                searchResultsContainer.style.setProperty('--count', 0);
            }
            searchTimer = setTimeout(doSearch, 400);
        });


        // This is a temporary description, so whatever
        const appContent = insertElement('div', fragment, { class: 'app-content' });
        const tempHome =  window.languagePack?.temp?.home ?? {};
        insertElement('h1', appContent, undefined, window.languagePack?.text?.home);
        insertElement('p', appContent, undefined, tempHome.p1?.description);
        insertElement('p', appContent, undefined, tempHome.p1?.tipsListTitle);
        if (tempHome.p1?.tipsList) {
            const ul = insertElement('ul', appContent);
            insertElement('li', ul, undefined, tempHome.p1?.tipsList[0]);
            const itemWithIconText = tempHome.p1?.tipsList[1];
            if (itemWithIconText) {
                const start = itemWithIconText.indexOf(':civitai:');
                if (start < 0) insertElement('li', ul, undefined, itemWithIconText);
                else {
                    const li = insertElement('li', ul, undefined, itemWithIconText.substring(0, start >= 0 ? start : undefined));
                    const icon = getIcon('civitai');
                    icon.style.display = 'inline';
                    li.appendChild(icon);
                    li.appendChild(document.createTextNode(itemWithIconText.substring(start + ':civitai:'.length)));
                }
            }
            insertElement('li', ul, undefined, tempHome.p1?.tipsList[2]);
        }
        insertElement('p', appContent, undefined, tempHome.p1?.goodluck);

        insertElement('hr', appContent);

        insertElement('h2', appContent, undefined, tempHome.settingsDescription ?? 'Settings');

        // Settings
        const settingsContainer = insertElement('div', appContent);
        const addSetting = ({ description, blockquote = null, toggleElement }) => {
            try {
                const container = createElement('div', { class: 'config-container' });
                container.appendChild(toggleElement);
                const descriptionContainer = insertElement('div', container, { class: 'config-description' });
                insertElement('p', descriptionContainer, undefined, description);
                if (blockquote) insertElement('blockquote', descriptionContainer, undefined, blockquote);
                settingsContainer.appendChild(container);
            } catch (_) {
                console.error(_);
                insertElement('p', settingsContainer, { class: 'error-text' }, `Error: ${_?.message ?? _}`);
            }
        };

        // NSFW Level
        addSetting({
            description: tempHome.nsfwLevelDescription ?? 'NSFW Level Description [PLACEHOLDER]',
            toggleElement: this.#genList({
                onchange: ({ newValue }) => {
                    SETTINGS.nsfwLevel = newValue;
                    SETTINGS.browsingLevel = this.#listFilters.browsingLevels[newValue] ?? 4;
                    SETTINGS.nsfw = SETTINGS.browsingLevel >= 4;
                    savePageSettings();
                },
                options: this.#listFilters.nsfwOptions,
                labels: this.#listFilters.genLabels(this.#listFilters.nsfwOptions, 'nsfwOptions'),
                value: SETTINGS.nsfwLevel,
                label: tempHome.nsfwLevel ?? 'NSFW Level'
            }).element,
        });

        // Color correction
        addSetting({
            description: tempHome.colorCorrectionDescription ?? 'If enabled, the text color in the model descriptions will be adjusted to improve readability.',
            toggleElement: this.#genBoolean({
                onchange: ({ newValue }) => {
                    SETTINGS.colorCorrection = newValue;
                    savePageSettings();
                },
                value: SETTINGS.colorCorrection,
                label: tempHome.colorCorrection ?? 'Color adjustment'
            }).element,
        });

        // Clean model names
        addSetting({
            description: tempHome.cleanModelNamesDescription ?? 'If enabled, model names will be filtered to hide "architecture spam" (i.e., the listing of all available architectures directly within a LoRA\'s name).',
            toggleElement: this.#genBoolean({
                onchange: ({ newValue }) => {
                    SETTINGS.cleanModelNames = newValue;
                    savePageSettings();
                },
                value: SETTINGS.cleanModelNames,
                label: tempHome.cleanModelNames ?? 'Clean model names'
            }).element,
        });

        // Autoplay
        addSetting({
            description: tempHome.autoplayDescription ?? 'If autoplay is disabled, cards won’t show GIFs, and videos on all pages will be paused by default, only playing on hover.',
            blockquote: tempHome.autoplayNote ?? '⚠ Strong impact on performance.',
            toggleElement: this.#genBoolean({
                onchange: ({ newValue }) => {
                    SETTINGS.autoplay = newValue;
                    localStorage.setItem('civitai-lite-viewer--time:nextCacheClearTime', new Date(Date.now() + 3 * 60 * 1000).toISOString());
                    savePageSettings();
                },
                value: SETTINGS.autoplay,
                label: tempHome.autoplay ?? 'Autoplay'
            }).element,
        });

        // Hide video preview on image-only models
        addSetting({
            description: tempHome.hideVideosOnImageModelsDescription ?? 'Hide video preview on image-only models in the list. If the preview only contains video, filtering is skipped for this model.',
            toggleElement: this.#genBoolean({
                onchange: ({ newValue }) => {
                    SETTINGS.hideVideosOnImageModels = newValue;
                    savePageSettings();
                },
                value: SETTINGS.hideVideosOnImageModels,
                label: tempHome.hideVideosOnImageModels ?? 'Hide video on image-only models'
            }).element,
        });

        // Unpopular models
        addSetting({
            description: tempHome.unpopularModelsDescription ?? 'Hide old and unpopular models from the list',
            toggleElement: this.#genBoolean({
                onchange: ({ newValue }) => {
                    SETTINGS.hideUnpopularModels = newValue;
                    savePageSettings();
                },
                value: SETTINGS.hideUnpopularModels,
                label: tempHome.hideUnpopularModels ?? 'Hide unpopular models'
            }).element,
        });

        // Closed models
        addSetting({
            description: tempHome.closedModelsDescription ?? 'Hide closed (api-only) models from the list',
            toggleElement: this.#genBoolean({
                onchange: ({ newValue }) => {
                    SETTINGS.hideClosedModels = newValue;
                    savePageSettings();
                },
                value: SETTINGS.hideClosedModels,
                label: tempHome.hideClosedModels ?? 'Hide closed models'
            }).element,
        });

        // Blacklist tagIds and presets
        try {
            const container = createElement('div', { class: 'config-container' });
            const hideByTagsToggles = insertElement('div', container, { class: 'config-boolean-list' });

            CONFIG.filters.tagBlacklistPresetKeys.forEach(key => {
                const { element } = this.#genBoolean({
                    onchange: ({ newValue }) => {
                        SETTINGS[key] = newValue;
                        savePageSettings();
                    },
                    value: SETTINGS[key],
                    label: tempHome[key] ?? key
                });
                hideByTagsToggles.appendChild(element);
            });

            const descriptionContainer = insertElement('div', container, { class: 'config-description' });
            insertElement('p', descriptionContainer, undefined, tempHome.imagesFilter ?? 'Images filter');
            settingsContainer.appendChild(container);
        } catch (_) {
            console.error(_);
            insertElement('p', settingsContainer, { class: 'error-text' }, `Error: ${_?.message ?? _}`);
        }

        // Hide untagded images
        addSetting({
            description: tempHome.hideWithoutTagIdsDescription ?? 'Hide untagded images from the infinite feed (tags are probably present, but the server returned an image without tags)',
            toggleElement: this.#genBoolean({
                onchange: ({ newValue }) => {
                    SETTINGS.hideWithoutTagIds = newValue;
                    savePageSettings();
                },
                value: SETTINGS.hideWithoutTagIds,
                label: tempHome.hideWithoutTagIds ?? 'Hide without tags'
            }).element,
        });

        // Blacklist tagIds
        if (DEVMODE) {
            addSetting({
                description: tempHome.blackListTagIdsDescription ?? 'List of tagIds to hide (separated by commas)',
                blockquote: tempHome.blackListTagIdsNote ?? 'A list of numeric tag IDs, used to hide images with these tags',
                toggleElement: this.#genStringInput({
                    onchange: ({ newValue }) => {
                        SETTINGS.blackListTagIds = newValue.split(',').map(tag => tag.trim()).filter(Boolean) ?? [];
                        savePageSettings();
                    },
                    value: SETTINGS.blackListTagIds.join(', '),
                    placeholder: tempHome.tagIdsSeparatedByCommas ?? 'Tag IDs separated by commas'
                }).element
            });
        }

        // Blacklist tags
        addSetting({
            description: tempHome.blackListTagsDescription ?? 'List of tags to hide (separated by commas)',
            toggleElement: this.#genStringInput({
                onchange: ({ newValue }) => {
                    SETTINGS.blackListTags = newValue.split(',').map(tag => tag.trim()).filter(Boolean) ?? [];
                    savePageSettings();
                },
                value: SETTINGS.blackListTags.join(', '),
                placeholder: tempHome.tagsSeparatedByCommas ?? 'Tags separated by commas'
            }).element
        });

        // Cache usage
        const cachesWrap = insertElement('div', appContent);
        navigator.storage.estimate().then(info => {
            const usageDetails = 'usageDetails' in info ? info.usageDetails : undefined;
            const caches = /** @type {any} */ (usageDetails)?.caches ?? info.usage;
            if (caches > 200000000) { // 191 Mb
                insertElement('h2', cachesWrap, undefined, tempHome.cachesTitle ?? 'Cache information');
                insertElement('p', cachesWrap, undefined, tempHome.cachesDescription ?? 'This is information about the size of the cache of this site on disk. If you changed DPR (Change page scale, change interface scale in OS), or SW scaling setting, then there could be outdated image sizes left, will be deleted automatically after some time, but you can delete them manually.');
                const cachesSizeWrap = insertElement('p', cachesWrap, undefined, `${tempHome.cachesSize ?? 'The size occupied by the cache on disk'}: `);
                const cacheFileSize = insertElement('span', cachesSizeWrap, { class: 'error-text' }, filesizeToString(caches));

                const updateCacheSize = () => {
                    if (!this.appElement.contains(cacheFileSize)) return;
                    navigator.storage.estimate().then(info => {
                        const usageDetails = 'usageDetails' in info ? info.usageDetails : undefined;
                        const caches = /** @type {any} */ (usageDetails)?.caches ?? info.usage;
                        if (caches < 200000000) cacheFileSize.classList.remove('error-text');
                        cacheFileSize.textContent = filesizeToString(caches);
                    });
                };

                const buttonsWrap = insertElement('div', cachesWrap, { style: 'display: flex; gap: 1em;' });
                const buttonRemoveOld = insertElement('button', buttonsWrap, undefined, tempHome?.removeCacheOld ?? 'Delete old cache');
                const buttonRemoveAll = insertElement('button', buttonsWrap, undefined, tempHome?.removeCacheAll ?? 'Delete all cache');

                // Timers are needed because it updates with a delay
                buttonRemoveOld.addEventListener('click', () => {
                    clearCache('old').then(response => {
                        updateCacheSize();
                        setTimeout(updateCacheSize, 500);
                        setTimeout(updateCacheSize, 2500);
                        notify(`Removed ${response?.countRemoved ?? -1} item(s)`);
                    });
                });
                buttonRemoveAll.addEventListener('click', () => {
                    clearCache('all').then(response => {
                        updateCacheSize();
                        setTimeout(updateCacheSize, 500);
                        setTimeout(updateCacheSize, 2500);
                        notify(`Removed ${response?.countRemoved ?? -1} item(s)`);
                    });
                });
            }
        });

        insertElement('hr', appContent);

        // version
        const versionList = [];
        if (DEVMODE) versionList.push(`Version: ${CONFIG.version}`);
        try {
            const d = new Date(CONFIG.updated);
            const fragment = new DocumentFragment();
            fragment.appendChild(document.createTextNode('Updated: '));
            insertElement('relative-time', fragment, { datetime: CONFIG.updated, 'lilpipe-text': d.toLocaleDateString() });
            versionList.push(fragment);
        } catch (error) {
            versionList.push('Updated: {Invalid Date}');
        }
        if (EXTENSION_INSTALLED) versionList.push(`API-Bridge: Installed`);
        if (DEVMODE) versionList.push(`Devmode: Enabled`);
        const versionWrap = insertElement('div', appContent, { class: 'badges', style: 'justify-content: center; gap: .5em;' });
        for (const line of versionList) {
            const badge = insertElement('div', versionWrap, { class: 'badge' });
            if (typeof line === 'string') badge.textContent = line;
            else if (line instanceof DocumentFragment) badge.appendChild(line);
        }

        return {
            element: fragment,
            title: window.languagePack?.text?.home ?? 'Home'
        };
    }

    static #buildArticlesQuery(rawParams = {}) {
        const collectionId = rawParams.collectionId || rawParams.collection || null;
        const username = rawParams.username || rawParams.user || undefined;
        const tag = rawParams.tag;

        const forcedPeriod = collectionId ? 'AllTime' : null;
        const sort = rawParams.sort && this.#listFilters.sortArticles.includes(rawParams.sort) ? rawParams.sort : 'Recently Updated';
        const period = forcedPeriod || (this.#listFilters.periodOptions.includes(rawParams.period) ? rawParams.period : 'Month');

        return {
            limit: CONFIG.perRequestLimits.articles,
            sort,
            period,
            browsingLevel: SETTINGS.browsingLevel,
            nsfw: SETTINGS.nsfw,
            tags: tag ? [+tag] : [],
            collectionId,
            username
        };
    }

    static gotoArticles(options = {}) {
        const { tag, username, collectionId } = options;
        const fragment = new DocumentFragment();
        const navigationState = copyThis(this.#state);
        const navCache = this.#cache.history.get(navigationState.id) ?? {};
        const key = `articles`;
        if (!navCache[key]) navCache[key] = {};
        const cache = navCache[key];
        if (!this.#state[key]) this.#state[key] = {};
        const state = this.#state[key];

        let query, hiddenArticles = 0;
        const layoutConfig = {
            id: 'articles',
            state: navigationState[`virtualScrollState-articles`] ?? null,
            gap: CONFIG.appearance.modelCard.gap,
            itemWidth: CONFIG.appearance.modelCard.width,
            itemHeight: CONFIG.appearance.modelCard.height,
            progressiveGenerator: this.#genArticleCardProgressive,
            getResizedOptions: () => ({
                gap: CONFIG.appearance.modelCard.gap,
                itemWidth: CONFIG.appearance.modelCard.width,
                itemHeight: CONFIG.appearance.modelCard.height
            }),
            passive: true,
            onElementRemove: this.#onCardRemoved.bind(this)
        };

        const loadItems = ({ cursor = undefined } = {}) => {
            if (cursor === undefined) {
                query = this.#buildArticlesQuery(options);
                state.filter = JSON.stringify(query);

                hiddenArticles = 0;

                if (cache.filter === state.filter && cache.items?.length) {
                    this.#log('Loading articles (nav cache)');
                    cursor = cache.nextCursor ?? null;
                    return {
                        items: cache.items,
                        cursor: cache.nextCursor
                    };
                } else {
                    cache.items = [];
                    cache.nextCursor = null;
                    cache.filter = null;
                }
            } else query.cursor = cursor;


            const apiPromise = this.#preClickResults[JSON.stringify(query)] ?? this.api.fetchArticles(query);
            return apiPromise.then(data => {
                cursor = data.metadata?.nextCursor ?? null;

                cache.nextCursor = cursor;
                cache.filter = state.filter;
                cache.items = cache.items?.concat(data.items) ?? data.items;

                return { cursor, items: data.items };
            });
        };
        let lastPreparedItems = null;
        const prepareItems = articles => {
            this.#log('Loaded articles:', articles);

            const hiddenBefore = hiddenArticles;
            const articleFilters = this.#getActiveFilters('articles');
            if (articleFilters.length > 0) {
                const countAll = articles.length;

                articles = filterItems(articles, articleFilters);

                if (countAll !== articles.length) {
                    hiddenArticles += countAll - articles.length;
                    this.#log(`Hidden ${hiddenArticles} article(s) with blacklist tags`);
                }
            }

            if (SETTINGS.blackListUserIds.length) {
                const countAll = articles.length;
                const userBlacklist = new Set(SETTINGS.blackListUserIds);

                articles = articles.filter(article => !userBlacklist.has(article?.userId ?? article?.creator?.id));

                if (articles.length !== countAll) {
                    this.#log(`Due to the users blacklist, ${countAll - articles.length} article(s) were hidden`);
                    hiddenArticles += countAll - articles.length;
                }
            }

            const modifiedPrevItems = new Set();
            let prevItems = [];
            let lookback = 0;

            // TODO: config param
            if (true) {
                const countAll = articles.length;
                const WINDOW_SIZE = 15;
                const MAX_VISIBLE = 1;

                lookback = WINDOW_SIZE - 1;
                prevItems = lookback > 0 && lastPreparedItems ? lastPreparedItems.slice(-lookback) : [];

                const prevItemByData = new Map();
                /** @type {Map<number|string, { anchors: any[], lastKeptIndex: number }>} */
                const authorWindow = new Map();
                const kept = [];

                for (let i = 0; i < prevItems.length; i++) {
                    const prevItem = prevItems[i];
                    const prevArticle = prevItem.data;
                    const authorId = prevArticle.userId ?? prevArticle.user?.id;
                    const isModerator = Boolean(prevArticle.user?.isModerator);

                    if (!authorId || isModerator) continue;

                    prevItemByData.set(prevArticle, prevItem);

                    const state = authorWindow.get(authorId);
                    if (!state || (i - state.lastKeptIndex) >= WINDOW_SIZE) {
                        authorWindow.set(authorId, { anchors: [prevArticle], lastKeptIndex: i });
                    } else if (state.anchors.length < MAX_VISIBLE) {
                        state.anchors.push(prevArticle);
                        state.lastKeptIndex = i;
                    }
                }

                const offset = prevItems.length;

                for (const article of articles) {
                    const authorId = article.userId ?? article.user?.id;
                    const isModerator = Boolean(article.user?.isModerator);

                    if (!authorId || isModerator) {
                        kept.push(article);
                        continue;
                    }

                    const currentIndex = offset + kept.length;
                    const state = authorWindow.get(authorId);

                    if (!state || (currentIndex - state.lastKeptIndex) >= WINDOW_SIZE) {
                        authorWindow.set(authorId, { anchors: [article], lastKeptIndex: currentIndex });
                        kept.push(article);
                        continue;
                    }

                    if (state.anchors.length < MAX_VISIBLE) {
                        state.anchors.push(article);
                        state.lastKeptIndex = currentIndex;
                        kept.push(article);
                        continue;
                    }

                    const anchor = state.anchors[state.anchors.length - 1];
                    const collapsedEntry = { id: article.id, title: article.title };

                    anchor._collapsedArticles ??= [];
                    anchor._collapsedArticles.push(collapsedEntry);

                    const prevItem = prevItemByData.get(anchor);
                    if (prevItem) modifiedPrevItems.add(prevItem);
                }

                if (countAll !== kept.length) {
                    articles.splice(0, articles.length, ...kept);
                    const collapsedCount = countAll - articles.length;
                    hiddenArticles += collapsedCount;
                    this.#log(`Collapsed ${collapsedCount} article(s) by author`);
                }
            }

            const newItems = articles.map(data => ({ id: data.id, data }));

            lastPreparedItems = lookback > 0 ? [...prevItems, ...newItems].slice(-lookback) : [];

            const items = modifiedPrevItems.size > 0 ? [...modifiedPrevItems, ...newItems] : newItems;

            return { items, hidden: hiddenArticles - hiddenBefore };
        };

        const filterKeys = [ 'sort', 'period' ];
        const startFiltersValues = {};
        for (const key of filterKeys) startFiltersValues[key] = options[key];
        const filter = this.#genArticlesListFilters((key, newValue) => {
            if (filterKeys.includes(key)) {
                options[key] = newValue;
                this.#setURLFilter(key, newValue);
            } else savePageSettings();
            this.#pageNavigation = Date.now();
            infinityScroll.reload();
        },
        startFiltersValues,
        {
            period: !collectionId
        });
        const filtersObject = filter.filtersObject;
        for (const key of filterKeys) {
            if (typeof options[key] === 'string' && options[key].includes(',')) continue; // do not change the content if it is a list
            options[key] = filtersObject[key];
        }
        fragment.appendChild(filter.element);


        const appContent = insertElement('div', fragment, { class: 'app-content app-content-wide cards-list-container' });
        const listWrap = insertElement('div', appContent, { id: 'articles-list' });
        appContent.appendChild(this.#genScrollToTopButton());

        const infinityScroll = this.#genInfinityScroll({
            layoutConfig, loadItems, prepareItems,
            labels: {
                hiddenItems: window.languagePack?.text?.hiddenModels ?? 'Due to the selected hide tags, {count} were hidden',
                units: window.languagePack?.units?.element ?? ['element', 'elements', 'elements'],
            }
        });

        listWrap.appendChild(infinityScroll.element);

        this.#addVirtualScroll(infinityScroll.layout);

        if (infinityScroll.promise instanceof Promise) {
            const firstLoadingPlaceholder = insertElement('div', appContent, { id: 'load-more', style: 'position: absolute; width: 100%;' });
            firstLoadingPlaceholder.appendChild(Controller.genLoadingIndicator());
            infinityScroll.promise.finally(() => firstLoadingPlaceholder.remove());

            if (!this.#isAppEmpty()) {
                const promise = Promise.race([
                    infinityScroll.promise,
                    new Promise(r => setTimeout(() => r('timeout'), CONFIG.timers.cacheWaitMax))
                ])
                .then(r => r === 'timeout' ? ({
                    element: fragment,
                    promise: infinityScroll.promise
                }) : ({ element: fragment }));

                return {
                    title: window.languagePack?.text?.articles ?? 'Articles',
                    promise
                };
            }

        }

        return {
            element: fragment,
            title: window.languagePack?.text?.articles ?? 'Articles',
            promise: infinityScroll.promise
        };
    }

    static gotoArticle(articleId) {
        const pageNavigation = this.#pageNavigation;
        const navigationState = copyThis(this.#state);
        const cache = this.#cache.history.get(navigationState.id) ?? {};
        if (!cache.descriptionImages) cache.descriptionImages = new Map();

        const insertArticle = article => {
            const fragment = new DocumentFragment();
            const appContent = insertElement('div', fragment, { class: 'app-content' });
            const page = insertElement('div', appContent, { class: 'model-page article-page', 'data-article-id': article.id });

            // Model name
            const modelNameWrap = insertElement('div', page, { class: 'model-name article-name' });
            const modelNameH1 = insertElement('h1', modelNameWrap, { class: 'model-name-header' }, article.title);
            const statsList = [
                { icon: 'bookmark', value: article.stats.collectedCount, unit: 'bookmark' },
                { icon: 'chat', value: article.stats.commentCount, unit: 'comment' },
                { icon: 'thunder', value: article.stats.tippedAmountCount, unit: 'buzz' },
                { icon: 'eye', value: article.stats.viewCount, unit: 'view' },
            ];
            const statsFragment = this.#genStats(statsList);
            modelNameH1.appendChild(statsFragment);

            const publishedAt = new Date(article.publishedAt);
            const updatedAt = new Date(article.updatedAt || article.publishedAt);
            const modelTagsWrap = insertElement('div', page, { class: 'badges model-tags' });
            const updateTags = tags => {
                modelTagsWrap.textContent = '';
                const badTags = new Set(SETTINGS.blackListTags);
                const badTagIds = new Set(SETTINGS.blackListTagIds);
                let categoryLink;
                tags.forEach((tag, i) => {
                    const a = insertElement('a', modelTagsWrap, { href: `#articles?tag=${encodeURIComponent(tag.id ?? tag.name)}`, class: `badge ${badTags.has(tag.name) || badTagIds.has(tag.id) ? ' error-text' : ''}` }, tag.name)
                    if (tag.name === article.category) categoryLink = a;
                });
                if (!categoryLink) categoryLink = createElement('div', { class: 'badge' }, article.category);
                categoryLink.classList.add('model-category');
                modelTagsWrap.prepend(categoryLink);

                const isUpdated = Math.abs(+updatedAt - +publishedAt) > 2 * 60 * 1000;
                const publishedDates = isUpdated ? [{ label: 'Updated', date: updatedAt }, { label: 'Published', date: publishedAt }] : [{ label: 'Published', date: publishedAt }];
                const relativeTime = this.#genRelativeTime(publishedDates, 24 * 60 * 60 * 1000);
                relativeTime.className = 'badge model-category separated-right';
                modelTagsWrap.prepend(relativeTime);

                // Creator
                if (article.user) {
                    const userInfo = {...article.user};
                    if (userInfo.username) userInfo.url = `#articles?username=${userInfo.username}`;
                    const userBLock = this.#genUserBlock(userInfo);
                    if(!SETTINGS.autoplay) userBLock.classList.add('image-hover-play', 'separated-right');
                    modelTagsWrap.prepend(userBLock);
                    const draggableTitleBase = window.languagePack?.text?.models_from ?? 'Models from {username}';
                    userBLock.querySelector('a')?.setAttribute('data-draggable-title', draggableTitleBase.replace('{username}', userInfo.username || 'user'));
                }
            };
            if (this.#state.article_tags || article.tags.join('').length <= 80) updateTags(article.tags);
            else {
                let currentLength = 0;
                const visibleTags = [];
                for (let i = 0; i < article.tags.length; i++) {
                    const tag = article.tags[i];
                    if (currentLength + tag.name.length > 80) break;
                    visibleTags.push(tag);
                    currentLength += tag.name.length;
                }

                if (
                    visibleTags.length + 1 < article.tags.length
                    && !visibleTags.some(tag => tag.name === article.category)
                ) {
                    const categoryTag = article.tags.find(tag => tag.name === article.category);
                    if (categoryTag) visibleTags.push(categoryTag);
                }

                updateTags(visibleTags);

                if (article.tags.length > visibleTags.length) {
                    const showMore = insertElement('button', modelTagsWrap, { class: 'badge show-more' });
                    showMore.appendChild(getIcon('arrow_down'));
                    insertElement('span', showMore, { class: 'darker-text', style: 'font-size: .75em;' }, ` +${article.tags.length - visibleTags.length}`);
                    showMore.addEventListener('click', () => {
                        this.setState({ article_tags: true });
                        updateTags(article.tags);
                    }, { once: true });
                }
            }

            // Download buttons
            const downloadButtons = createElement('div', { class: 'model-download-files' });
            article.attachments.forEach(file => {
                const fileSize = filesizeToString(file.sizeKB / 0.0009765625);
                const downloadUrl = file.downloadUrl || `${CONFIG.civitai_url}/api/download/attachments/${file.id}`; // file.url - required auth
                const a = insertElement('a', downloadButtons, { class: 'link-button', target: '_blank', href: downloadUrl });
                a.appendChild(getIcon('download'));
                insertElement('span', a, undefined, file.name || 'Unnamed');
                insertElement('span', a, { class: 'dark-text' }, ` ${fileSize}`);
                if (file.name) a.setAttribute('data-filename', file.name);
            });
            if (article.attachments.length) modelNameWrap.appendChild(downloadButtons);

            // Article cover
            if (article.coverImage) {
                const modelPreviewWrap = insertElement('div', page, { class: 'model-preview article-preview' });
                const mediaElement = this.#genMediaElement({ media: article.coverImage, width: Math.min(CONFIG.appearance.appWidth, this.windowWidth), target: 'model-preview', allowAnimated: true });
                modelPreviewWrap.appendChild(mediaElement);
                this.#genMediaPreviewFromPrevPage(mediaElement, article.coverImage.id);
            }

            const content = createElement('div', { class: 'model-description article-content' });

            // Content
            const description = this.#analyzeModelDescriptionString(article.content);
            const modelDescriptionFragment = safeParseHTML(description);
            this.#analyzeModelDescription(modelDescriptionFragment, cache);
            if(SETTINGS.colorCorrection) {
                const options = {
                    color: CONFIG.theme.colors.text.base.rgb,
                    backgroundColor: CONFIG.theme.colors.bg.body.rgb
                };
                this.#analyzeTextColors(modelDescriptionFragment, options);
            }
            page.appendChild(content);

            // Adding virtual scrolling if there are many elements (For example an article with id = 3733)
            if (VirtualList.getItems(modelDescriptionFragment).length > 400) {
                let virtualScroll;
                if (SETTINGS.useLegacyVirtualList) {
                    virtualScroll = this.#genFakeVirtualScroll(`article-${article.id}`, content, modelDescriptionFragment);
                } else {
                    virtualScroll = new VirtualList(content, { id: `article-${article.id}`, passive: true, content: modelDescriptionFragment });
                }
                this.#addVirtualScroll(virtualScroll);
            } else {
                content.appendChild(modelDescriptionFragment);
            }

            // Comments
            if (EXTENSION_INSTALLED && article.stats?.commentCount) {
                const { element: commentsElement, promise } = this.#genComments({ entityId: article.id, entityType: 'article', opCreator: article.user?.username || null, state: navigationState });
                page.appendChild(commentsElement);
            }

            // Open in CivitAI
            insertElement('a', page, { href: `${CONFIG.civitai_url}/articles/${article.id}`, target: '_blank', class: 'link-button link-open-civitai external-link' }, window.languagePack?.text?.openOnCivitAI ?? 'Open CivitAI');

            fragment.appendChild(this.#genScrollToTopButton());

            return { element: fragment, title: article.title };
        };

        const cachedModel = this.#cache.articles.get(`${articleId}`) || this.#preClickResults[`${articleId}-result`];
        if (cachedModel) {
            this.#log('Loaded article (cache):', cachedModel);
            return insertArticle(cachedModel);
        }

        const apiPromise = this.#preClickResults[articleId] ?? this.api.fetchArticle(Number(articleId));
        const promise = apiPromise
        .then(data => {
            if (data?.id) this.#cache.articles.set(`${data.id}`, data);
            if (pageNavigation !== this.#pageNavigation) return;
            this.#log('Loaded article:', data);
            return insertArticle(data);
        }).catch(error => {
            console.error(error);
            if (pageNavigation !== this.#pageNavigation) return;
            return this.#gotoError(error);
        });

        return { promise };
    }

    static gotoImage(imageId, nsfwLevel) {
        const appContent = createElement('div', { class: 'app-content-wide full-image-page' });

        const cachedMedia = this.#cache.images.get(`${imageId}`) || this.#preClickResults[`${imageId}-result`];
        if (cachedMedia) {
            this.#log('Loaded image info (cache)', cachedMedia);
            if (!this.#cache.images.has(`${imageId}`)) this.#cache.images.set(`${imageId}`, cachedMedia);
            const { element: imageFullPage, title } = this.#genImageFullPage(cachedMedia);
            appContent.appendChild(imageFullPage);
            return { element: appContent, title, headerFormat: 'mini', footerBehavior: 'static' };
        }

        const pageNavigation = this.#pageNavigation;
        const apiPromise = this.#preClickResults[imageId] ?? this.api.fetchImageMeta(imageId, nsfwLevel);
        const promise = apiPromise.then(media => {
            if (pageNavigation !== this.#pageNavigation) return;
            this.#log('Loaded image info', media);
            if (String(media.id) !== String(imageId)) throw new Error(`Invalid id, should be ${imageId}, but returned ${media.id}.`);

            this.#cache.images.set(`${imageId}`, media);
            if (!media) throw new Error('No Meta.');

            const { element: imageFullPage, title } = this.#genImageFullPage(media);
            appContent.appendChild(imageFullPage);
            return { element: appContent, title, headerFormat: 'mini', footerBehavior: 'static' };
        }).catch(error => {
            if (pageNavigation !== this.#pageNavigation) return;
            console.error(error);
            console.error('Error:', error?.message ?? error);
            appContent.appendChild(this.#genErrorPage(error?.message ?? 'Error'));

            if (error?.message === 'No Meta.') insertElement('p', appContent, { class: 'error-text' }, 'Some images cannot be retrieved via API, you can try opening this image on the original site');
            if (error?.message.startsWith('Invalid id,')) insertElement('p', appContent, { class: 'error-text' }, 'The API returned the wrong image, you can try opening this image on the original site');
            appContent.style.display = 'flex';
            appContent.style.flexDirection = 'column';
            insertElement('a', appContent, { href: `${CONFIG.civitai_url}/images/${imageId}`, target: '_blank', class: 'link-button link-open-civitai external-link' }, window.languagePack?.text?.openOnCivitAI ?? 'Open CivitAI');
            return { element: appContent };
        });

        return { promise };
    }

    static gotoImages(options = {}) {
        const appContentWide = createElement('div', { class: 'app-content app-content-wide cards-list-container' });
        const { element: imagesList, promise: imagesListPromise } = this.#genImages(options);
        appContentWide.appendChild(imagesList);
        appContentWide.appendChild(this.#genScrollToTopButton());

        if (imagesListPromise instanceof Promise && !this.#isAppEmpty()) {
            const promise = Promise.race([
                imagesListPromise,
                new Promise(r => setTimeout(() => r('timeout'), CONFIG.timers.cacheWaitMax))
            ])
            .then(r => r === 'timeout' ? ({
                element: appContentWide,
                promise: imagesListPromise
            }) : ({ element: appContentWide }));

            return {
                title: window.languagePack?.text?.images ?? 'Images',
                promise
            };
        }

        return {
            element: appContentWide,
            title: window.languagePack?.text?.images ?? 'Images',
            promise: imagesListPromise
        };
    }

    static gotoCollection(id) {
        const pageNavigation = this.#pageNavigation;
        const navigationState = copyThis(this.#state);

        const insertCollectionPage = collection => {
            const title = [collection.name];

            const cache = this.#cache.history.get(navigationState.id) ?? {};
            if (!cache.descriptionImages) cache.descriptionImages = new Map();

            const fragment = new DocumentFragment();
            const appContent = insertElement('div', fragment, { class: 'app-content app-content-small collection-page' });
            const appContentWide = insertElement('div', fragment, { class: 'app-content app-content-wide cards-list-container' });

            // Title
            insertElement('h1', appContent, { class: 'model-name' }, collection.name);

            // Creator
            if (collection.user) {
                const userBLock = this.#genUserBlock(collection.user);
                if(!SETTINGS.autoplay) userBLock.classList.add('image-hover-play');
                appContent.appendChild(userBLock);
            }

            // Description
            if (collection.description) {
                const modelDescription = createElement('div', { class: 'model-description' });
                const description = this.#analyzeModelDescriptionString(collection.description);
                const modelDescriptionFragment = safeParseHTML(description);
                this.#analyzeModelDescription(modelDescriptionFragment, cache);
                if(SETTINGS.colorCorrection) {
                    const options = {
                        color: CONFIG.theme.colors.text.base.rgb,
                        backgroundColor: CONFIG.theme.colors.bg.body.rgb
                    };
                    this.#analyzeTextColors(modelDescriptionFragment, options);
                }
                modelDescription.appendChild(modelDescriptionFragment);
                if (modelDescription.childNodes.length) appContent.appendChild(modelDescription);
            }

            const itemsList = ({
                Image: this.gotoImages,
                Model: this.gotoModels,
                Article: this.gotoArticles

            })[collection.type]?.bind(this)({ collectionId: collection.id }) ?? null;

            if (itemsList.element) appContentWide.appendChild(itemsList.element);

            let promise = itemsList.promise;

            if (promise instanceof Promise) {
                promise = promise.then(result => {
                    if (result?.element) appContentWide.appendChild(result.element);
                    return { element: fragment, title };
                });
                return { promise };
            } else return { element: fragment, title };
        };

        const cached = this.#cache.collections.get(`${id}`) || this.#preClickResults[`${id}-result`];
        if (cached) {
            this.#log('Loaded collection (cache):', cached);
            return insertCollectionPage(cached);
        }

        const apiPromise = this.#preClickResults[id] ?? this.api.fetchCollectionInfo(id);
        const promise = apiPromise
        .then(data => {
            if (data?.id) this.#cache.collections.set(`${data.id}`, data);
            if (pageNavigation !== this.#pageNavigation) return;
            this.#log('Loaded collection:', data);
            const result = insertCollectionPage(data);
            if (result.promise) return result.promise;
            return result;
        }).catch(error => {
            if (pageNavigation !== this.#pageNavigation) return;
            return this.#gotoError(error);
        });

        return { promise };
    }

    static gotoPost(id) {
        const pageNavigation = this.#pageNavigation;
        const navigationState = copyThis(this.#state);

        const insertPostPage = post => {
            const title = [post.title];

            const cache = this.#cache.history.get(navigationState.id) ?? {};
            if (!cache.descriptionImages) cache.descriptionImages = new Map();

            const fragment = new DocumentFragment();
            const appContent = insertElement('div', fragment, { class: 'app-content app-content-small post-page' });
            const appContentWide = insertElement('div', fragment, { class: 'app-content app-content-wide cards-list-container' });

            // Title
            if (post.title) insertElement('h1', appContent, { class: 'model-name' }, post.title);

            // Creator
            if (post.user) {
                const userBLock = this.#genUserBlock(post.user);
                if(!SETTINGS.autoplay) userBLock.classList.add('image-hover-play');
                appContent.appendChild(userBLock);
            }

            // Description
            if (post.description) {
                const modelDescription = createElement('div', { class: 'model-description' });
                const description = this.#analyzeModelDescriptionString(post.description);
                const modelDescriptionFragment = safeParseHTML(description);
                this.#analyzeModelDescription(modelDescriptionFragment, cache);
                if(SETTINGS.colorCorrection) {
                    const options = {
                        color: CONFIG.theme.colors.text.base.rgb,
                        backgroundColor: CONFIG.theme.colors.bg.body.rgb
                    };
                    this.#analyzeTextColors(modelDescriptionFragment, options);
                }
                modelDescription.appendChild(modelDescriptionFragment);
                if (modelDescription.childNodes.length) appContent.appendChild(modelDescription);
            }

            const itemsList = this.gotoImages({ postId: post.id });

            if (itemsList.element) appContentWide.appendChild(itemsList.element);

            let promise = itemsList.promise;

            if (promise instanceof Promise) {
                promise = promise.then(result => {
                    if (result?.element) appContentWide.appendChild(result.element);
                    return { element: fragment, title };
                });
                return { promise };
            } else return { element: fragment, title };
        };

        const cached = this.#cache.postsInfo.get(`${id}`) || this.#preClickResults[`${id}-result`];
        if (cached) {
            this.#log('Loaded post (cache):', cached);
            return insertPostPage(cached);
        }

        const apiPromise = this.#preClickResults[id] ?? this.api.fetchPostInfo(id);
        const promise = apiPromise
        .then(data => {
            if (data?.id) this.#cache.postsInfo.set(`${data.id}`, data);
            if (pageNavigation !== this.#pageNavigation) return;
            this.#log('Loaded post:', data);
            const result = insertPostPage(data);
            if (result.promise) return result.promise;
            return result;
        }).catch(error => {
            if (pageNavigation !== this.#pageNavigation) return;
            return this.#gotoError(error);
        });

        return { promise };
    }

    static gotoModelByHash(hash) {
        const pageNavigation = this.#pageNavigation;

        const redirect = model => {
            if (pageNavigation !== this.#pageNavigation) return;
            if (!model || !model?.modelId) {
                this.#log('There is no model id here...', model);
                const errorPage = this.#genErrorPage(model?.error ?? `No models found with this hash (${hash})`);
                return { element: errorPage };
            }
            const { modelId, name: modelVersionName } = model ?? {};
            return this.gotoModel(modelId, modelVersionName);
        };

        const cached = this.#cache.modelVersions.get(hash) || this.#preClickResults[`${hash}-result`];
        if (cached !== undefined) return redirect(cached);

        const apiPromise = this.#preClickResults[hash] ?? this.api.fetchModelVersionInfo(hash, true);
        const promise = apiPromise.then(redirect).catch(redirect);
        return { promise };
    }

    static gotoModel(id, version = null, params = undefined) {
        const pageNavigation = this.#pageNavigation;
        const navigationState = copyThis(this.#state);

        // api dont return images... so we need load them after loading model info... bad design...
        const checkModelVersionImages = (model, version = null) => {
            if (!EXTENSION_INSTALLED) return true;
            const modelVersion = version ? model.modelVersions.find(v => v.name === version || v.id === Number(version)) ?? model.modelVersions[0] : model.modelVersions[0];
            if (Array.isArray(modelVersion.images)) return true;

            return this.api.fetchImages({ modelVersionId: modelVersion.id, prioritizedUserIds: model.creator?.id ? [ model.creator.id ] : [], limit: 20, browsingLevel: SETTINGS.browsingLevel, period: 'AllTime', sort: 'Most Reactions' }).then(response => {
                console.log(`Loaded cover images for model version: ${modelVersion.id}`, response.items);
                modelVersion.images = response.items || [];
            });
        };

        const insertModelPage = model => {
            if (!model.modelVersions.length) {
                return this.#gotoError({ message: 'Model not available. API returned empty list.' });
            }

            const modelVersion = version ? model.modelVersions.find(v => v.name === version || v.id === Number(version)) ?? model.modelVersions[0] : model.modelVersions[0];
            const title = [model.name, modelVersion.name, modelVersion.baseModel, model.type];

            const fragment = new DocumentFragment();
            const appContent = insertElement('div', fragment, { class: 'app-content' });
            appContent.appendChild(this.#genModelPage({ model, version, state: navigationState }));

            // Images
            const appContentWide = insertElement('div', fragment, { class: 'app-content app-content-wide cards-list-container' });
            const imagesTitle = insertElement('h2', appContentWide, { style: 'justify-content: center;' });
            const imagesTitle_link = insertElement('a', imagesTitle, { href: `#images?model=${model.id}&modelversion=${modelVersion.id}` }, window.languagePack?.text?.images ?? 'Images');
            imagesTitle_link.prepend(getIcon('image'));
            let promise = null;
            if (this.#state.images_loaded) {
                const { element: imagesList, promise: imagesListPromise } = this.#genImages({ ...params, modelId: model.id, opCreator: model.creator?.username, modelVersionId: modelVersion.id, state: navigationState });
                if (imagesListPromise) {
                    let timerWon = false;
                    const timerPromise = new Promise(resolve =>
                        setTimeout(() => {
                            timerWon = true;
                            resolve();
                        }, 600)
                    );
                    promise = Promise.race([imagesListPromise, timerPromise]).then(() => timerWon ? imagesListPromise.then(() => this.onScroll()) : null);
                }
                appContentWide.appendChild(imagesList);
                appContentWide.appendChild(this.#genScrollToTopButton());
            } else {
                const imagesListTrigger = insertElement('div', appContentWide, undefined, '...');
                onTargetInViewport(imagesListTrigger, () => {
                    imagesListTrigger.remove();
                    this.setState({ images_loaded: true });
                    const { element: imagesList, promise: imagesListPromise } = this.#genImages({ ...params, modelId: model.id, opCreator: model.creator?.username, modelVersionId: modelVersion.id, state: navigationState });
                    imagesListPromise?.then(() => {
                        if (pageNavigation !== this.#pageNavigation) return;
                        this.onScroll();
                    });
                    appContentWide.appendChild(imagesList);
                    appContentWide.appendChild(this.#genScrollToTopButton());
                });
            }

            if (promise instanceof Promise) {
                promise = promise.then(() => ({ element: fragment, title }));
                return { promise };
            } else return { element: fragment, title };
        };

        const cachedModel = this.#cache.models.get(`${id}`) || this.#preClickResults[`${id}-result`];
        if (cachedModel) {
            this.#log('Loaded model (cache):', cachedModel);
            const coverImagesPromise = checkModelVersionImages(cachedModel, version);
            if (coverImagesPromise instanceof Promise) {
                return {
                    promise: coverImagesPromise.then(() => insertModelPage(cachedModel))
                };
            }
            return insertModelPage(cachedModel);
        }

        const apiPromise = this.#preClickResults[id] ?? this.api.fetchModelInfo(id);
        const promise = apiPromise
        .then(data => {
            if (data?.id) this.#cache.models.set(`${data.id}`, data);
            if (pageNavigation !== this.#pageNavigation) return;
            this.#log('Loaded model:', data);
            const coverImagesPromise = checkModelVersionImages(data, version);
            if (coverImagesPromise instanceof Promise) {
                return {
                    promise: coverImagesPromise.then(() => insertModelPage(data))
                };
            }
            return insertModelPage(data);
        }).catch(error => {
            if (pageNavigation !== this.#pageNavigation) return;
            return this.#gotoError(error);
        });

        return { promise };
    }

    static #buildModelsQuery(rawParams = {}) {
        const collectionId = rawParams.collectionId || rawParams.collection || null;
        const tag = rawParams.tag ?? '';
        const searchQuery = rawParams.query;
        const username = rawParams.username || rawParams.searchUsername || rawParams.user || undefined;

        const forcedPeriod = collectionId ? 'AllTime' : null;
        const forcedType = collectionId ? 'All' : null;
        const forcedCheckpointType = collectionId ? 'All' : null;
        const forcedBaseModel = collectionId ? 'All' : null;

        const rawTypes = forcedType ? [] : rawParams.types?.split(',').filter(type => this.#types.options.includes(type)) || [];
        const types = forcedType || (rawTypes.length || rawParams.types === 'All' ? rawTypes : [ 'Checkpoint' ]);
        const sort = rawParams.sort && this.#listFilters.sortModels.includes(rawParams.sort) ? rawParams.sort : 'Highest Rated';
        const period = forcedPeriod || (this.#listFilters.periodOptions.includes(rawParams.period) ? rawParams.period : 'Month');
        const checkpointType = forcedCheckpointType || ( this.#listFilters.checkpointTypes.includes(rawParams.checkpointType) ? rawParams.checkpointType : 'All');
        const rawBaseModels = forcedBaseModel ? [] : rawParams.baseModels?.split(',').filter(base => this.#models.options.includes(base)) || [];
        const baseModels = forcedBaseModel || (rawBaseModels.length ? rawBaseModels : []);

        return {
            limit: CONFIG.perRequestLimits.models,
            tag,
            query: searchQuery,
            collectionId,
            username,
            types,
            sort,
            period,
            checkpointType,
            baseModels,
            browsingLevel: SETTINGS.browsingLevel,
            nsfw: SETTINGS.nsfw,
            combineWithPublicData: EXTENSION_INSTALLED && SETTINGS.showCurrentModelVersionStats
        };
    }

    static gotoModels(options = {}) {
        const { collectionId = null } = options;
        const navigationState = copyThis(this.#state);
        const navCache = this.#cache.history.get(navigationState.id) ?? {};
        const key = `models`;
        if (!navCache[key]) navCache[key] = {};
        const cache = navCache[key];
        if (!this.#state[key]) this.#state[key] = {};
        const state = this.#state[key];

        let query;
        let modelById = new Map(), hiddenModels = 0;
        const fragment = new DocumentFragment();

        const filterKeys = [ 'baseModels', 'types', 'checkpointType', 'sort', 'period' ];
        const startFiltersValues = {};
        for (const key of filterKeys) startFiltersValues[key] = options?.[key];
        const filter = this.#genModelsListFilters((key, newValue) => {
            if (filterKeys.includes(key)) {
                options[key] = newValue;
                this.#setURLFilter(key, newValue);
            } else savePageSettings();
            this.#pageNavigation = Date.now();
            infinityScroll.reload();
        },
        startFiltersValues,
        {
            period: !collectionId,
            types: !collectionId,
            checkpointType: !collectionId,
            baseModels: !collectionId
        });
        const filtersObject = filter.filtersObject;
        for (const key of filterKeys) {
            if (typeof options[key] === 'string' && options[key].includes(',')) continue; // do not change the content if it is a list
            options[key] = filtersObject[key];
        }
        fragment.appendChild(filter.element);

        const appContent = insertElement('div', fragment, { class: 'app-content app-content-wide cards-list-container' });
        const listWrap = insertElement('div', appContent, { id: 'models-list' });
        appContent.appendChild(this.#genScrollToTopButton());

        const layoutConfig = {
            id: 'models',
            state: navigationState[`virtualScrollState-models`] ?? null,
            gap: CONFIG.appearance.modelCard.gap,
            itemWidth: CONFIG.appearance.modelCard.width,
            itemHeight: CONFIG.appearance.modelCard.height,
            progressiveGenerator: this.#genModelCardProgressive,
            getResizedOptions: () => ({
                gap: CONFIG.appearance.modelCard.gap,
                itemWidth: CONFIG.appearance.modelCard.width,
                itemHeight: CONFIG.appearance.modelCard.height
            }),
            passive: true,
            onElementRemove: this.#onCardRemoved.bind(this)
        };

        const onPointerDown = id => {
            if (!SETTINGS.assumeListSameAsModel || EXTENSION_INSTALLED) return;
            if (!modelById.has(id)) return;
            const model = modelById.get(id);
            this.#cache.models.set(`${id}`, model);
        };
        const sortByDownloads = () => {
            // Sort by most downloaded first version (not newest, but first in the list)
            console.log('Sort loaded models by most downloaded version');
            const items = infinityScroll.layout.getItems();
            const sorted = items.sort((a, b) => {
                const aCount = a.data?.modelVersions[0]?.stats?.downloadCount || 0;
                const bCount = b.data?.modelVersions[0]?.stats?.downloadCount || 0;
                return bCount - aCount;
            });

            infinityScroll.layout.clear();
            infinityScroll.layout.addItems(sorted);
            document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
        };
        const genEndButtons = () => {
            if (!EXTENSION_INSTALLED || SETTINGS.sort !== 'Most Downloaded') return;
            if (modelById.size < 2) return;

            const container = createElement('div', { class: 'no-more-buttons' });
            const buttonSort = insertElement('button', container, undefined, 'Sort by version downloads');
            buttonSort.prepend(getIcon('reload'));
            buttonSort.addEventListener('click', sortByDownloads, { once: true });
            return container;
        };
        if (DEVMODE && options.sort === 'Most Downloaded') listWrap.sortByDownloads = sortByDownloads; // For manual call from console

        const loadItems = ({ cursor = undefined } = {}) => {
            if (cursor === undefined) {
                query = this.#buildModelsQuery(options);
                state.filter = JSON.stringify(query);

                modelById = new Map();
                hiddenModels = 0;

                if (cache.filter === state.filter && cache.items?.length) {
                    this.#log('Loading models (nav cache)');
                    cursor = cache.nextCursor ?? null;
                    return {
                        items: cache.items,
                        cursor: cache.nextCursor
                    };
                } else {
                    cache.items = [];
                    cache.nextCursor = null;
                    cache.filter = null;
                }
            } else query.cursor = cursor;


            const apiPromise = this.#preClickResults[JSON.stringify(query)] ?? this.api.fetchModels(query);
            return apiPromise.then(data => {
                cursor = data.metadata?.nextCursor ?? null;

                cache.nextCursor = cursor;
                cache.filter = state.filter;
                cache.items = cache.items?.concat(data.items) ?? data.items;

                return { cursor, items: data.items };
            });
        };
        const prepareItems = models => {
            this.#log('Loaded models:', models);

            const hiddenBefore = hiddenModels;
            const countAll = models.length;

            const userBlacklist = new Set(SETTINGS.blackListUserIds);

            const imageModels = new Set();
            if (SETTINGS.hideVideosOnImageModels) {
                const modelTags = this.#models.tags;
                for (const baseModel in modelTags) {
                    const tags = modelTags[baseModel];
                    if (tags.includes('image') && !tags.includes('video') && !tags.includes('audio')) {
                        imageModels.add(baseModel);
                    }
                }
            }

            const imageFilters = this.#getActiveFilters('images');
            const compiledImageFilters = imageFilters.length ? compileFilterItemsRules(imageFilters) : null;
            const modelFilters = this.#getActiveFilters('models');
            const hasTagFilters = imageFilters.length || modelFilters.length;

            const resultModels = [];

            for (let i = 0; i < models.length; i++) {
                const originalModel = models[i];

                // Basic empty check
                if (!originalModel?.modelVersions?.length) continue;

                // Blacklist checks
                if (userBlacklist.has(originalModel?.creator?.id)) continue;

                // Early Access check
                if (SETTINGS.hideEarlyAccess && originalModel.modelVersions.some(version => version.earlyAccessDeadline || version.paidAccess?.permanent || version.paidAccess?.terms?.download?.price)) continue;

                // Shallow clone
                const model = {
                    ...originalModel,
                    modelVersions: originalModel.modelVersions.map(version => ({
                        ...version,
                        images: version.images ? [...version.images] : undefined
                    }))
                };

                const firstVersion = model.modelVersions[0];

                // Hide video previews
                if (SETTINGS.hideVideosOnImageModels && firstVersion.images?.length) {
                    const baseModel = firstVersion.baseModel || (Array.isArray(model.baseModels) ? model.baseModels[0] : null);
                    if (imageModels.has(baseModel)) {
                        const filteredImages = firstVersion.images.filter(media => media.type === 'image');
                        if (filteredImages.length) {
                            firstVersion.images = filteredImages;
                        }
                    }
                }

                // Filter by tagIds
                if (hasTagFilters) {
                    if (firstVersion.images?.length) {
                        firstVersion.images = this.#filterImages(firstVersion.images, { filters: imageFilters, compiledFilters: compiledImageFilters });
                        if (!firstVersion.images.length) continue;
                    }
                }

                resultModels.push(model);
            }

            let finalModels = hasTagFilters ? filterItems(resultModels, modelFilters) : resultModels;

            const hiddenCount = countAll - finalModels.length;
            hiddenModels += hiddenCount;

            for (let i = 0; i < finalModels.length; i++) {
                const model = finalModels[i];
                if (!modelById.has(model.id)) {
                    modelById.set(model.id, model);
                }
            }

            const items = finalModels.map(data => ({ id: data.id, data }));
            return { items, hidden: hiddenModels - hiddenBefore };
        };

        const infinityScroll = this.#genInfinityScroll({
            layoutConfig, onPointerDown, loadItems, prepareItems, genEndButtons,
            labels: {
                hiddenItems: window.languagePack?.text?.hiddenModels ?? 'Due to the selected hide tags, {count} were hidden',
                units: window.languagePack?.units?.element ?? ['element', 'elements', 'elements'],
            }
        });

        listWrap.appendChild(infinityScroll.element);

        this.#addVirtualScroll(infinityScroll.layout);

        if (infinityScroll.promise instanceof Promise) {
            const firstLoadingPlaceholder = insertElement('div', appContent, { id: 'load-more', style: 'position: absolute; width: 100%;' });
            firstLoadingPlaceholder.appendChild(Controller.genLoadingIndicator());
            infinityScroll.promise.finally(() => firstLoadingPlaceholder.remove());

            if (!this.#isAppEmpty()) {
                const promise = Promise.race([
                    infinityScroll.promise,
                    new Promise(r => setTimeout(() => r('timeout'), CONFIG.timers.cacheWaitMax))
                ])
                .then(r => r === 'timeout' ? ({
                    element: fragment,
                    promise: infinityScroll.promise
                }) : ({ element: fragment }));

                return {
                    title: window.languagePack?.text?.models ?? 'Models',
                    promise
                };
            }
        }

        return {
            element: fragment,
            title: window.languagePack?.text?.models ?? 'Models',
            promise: infinityScroll.promise
        }
    }

    static gotoModel3d(options = {}) {
        // TODO: When there are more models on the site, I will finish this.
    }

    static gotoModels3d(options = {}) {

    }

    static createCivitUrl() {
        if (!location.hash.includes('?')) return null;
        try {
            const params = parseParams(location.hash.substring(location.hash.indexOf('?') + 1));

            if (params.model) return `${CONFIG.civitai_url}/models/${params.model}/`;
            if (params.article) return `${CONFIG.civitai_url}/articles/${params.article}/`;
            if (params.image) return `${CONFIG.civitai_url}/images/${params.image}/`;
            return null;
        } catch (_) {
            return null;
        }
    }

    static openFromCivitUrl(href) {
        const { localUrl } = this.parseCivUrl(href);
        if (!localUrl) return this.#gotoError(new Error('Unsupported url'));
        this.navigate({ hash: localUrl });
    }

    static parseCivUrl(url) {
        let localUrl = null;

        try {
            url = (url instanceof URL) ? url : new URL(url);
            if (!CONFIG.civitai_origins.has(url.origin)) throw new Error(`Unknown url origin, must be one of ${Array.from(CONFIG.civitai_origins).map(u => `"${u}"`).join(', ')}`);

            const params = Object.fromEntries(url.searchParams);
            for (const rule of this.#civUrlRules) {
                if (rule.match({ url, params })) {
                    rule.parse({ url, params });
                    localUrl = rule.toLocal({ url, params });
                    break;
                }
            }

            return { localUrl, params };
        } catch (error) {
            if (!error?.message?.startsWith(`Failed to construct 'URL'`)) console.warn(error?.message ?? error);
            return { localUrl: null, params: {} };
        }
    }

    static createLinkPreview(url) {
        if (!url) return;
        if (!(url instanceof URL)) url = toURL(url, location.origin);
        if (!url) return;

        let imageId = null, postId = null, modelId = null, articleId = null, collectionId = null, modelVersionId = null;

        if (CONFIG.civitai_origins.has(url.origin)) {
            const { params } = this.parseCivUrl(url);
            imageId = params.imageId;
            modelId = params.modelId;
            articleId = params.articleId;
            postId = params.postId;
            collectionId = params.collectionId;
            modelVersionId = params.modelVersionId;
        }

        if (url.origin === location.origin) {
            const [ pageId, paramString ] = url.hash.split('?') ?? [];
            const params = parseParams(paramString);
            imageId = params.image;
            postId = params.post;
            modelId = params.model;
            articleId = params.article;
            collectionId = params.collection;
            modelVersionId = params.version;
        }

        if (collectionId) {
            const showCollection = collection => {
                const card = this.#genCollectionCard(collection, { itemWidth: CONFIG.appearance.modelCard.width, itemHeight: CONFIG.appearance.modelCard.height, forceAutoplay: true, version: modelVersionId });
                return card;
            };

            if (this.#cache.collections.has(collectionId)) {
                const cached = this.#cache.collections.get(collectionId);
                if (cached) return showCollection(cached);
                else return this.#genErrorPage(`No collection with id ${collectionId}`);
            }

            return this.api.fetchCollectionInfo(collectionId).then(collection => {
                if (collection) this.#cache.collections.set(collectionId, collection);
                return showCollection(collection);
            }).catch(error => {
                if (error?.message.startsWith('No collection with id')) {
                    this.#cache.collections.set(collectionId, null); // Do not try to download again if there is no collection with this ID
                }
                return this.#genErrorPage(error?.message ?? 'Error');
            });
        }

        if (imageId || postId) {
            const showImage = media => {
                let maxImg = media;
                if (media instanceof Set) {
                    const arr = [...media];
                    maxImg = arr.reduce((max, img) => {
                        const s = img.stats;
                        const rate = s.likeCount + s.dislikeCount + s.cryCount + s.heartCount + s.laughCount;
                        if (rate > max.rate) {
                            max.rate = rate;
                            max.img = img;
                        }
                        return max;
                    }, { rate: -1, img: arr[0] }).img;

                    const newData = new Set([maxImg, ...arr.filter(img => img !== maxImg)]);
                    media = newData;
                }
                if (!media || !maxImg) return this.#genErrorPage('No Meta');
                const baseWidth = CONFIG.appearance.imageCard.width;
                const aspectRatio = Math.min(maxImg.width / maxImg.height, 2);
                const itemWidth = aspectRatio > 1.38 ? Math.round(baseWidth * aspectRatio) : baseWidth;
                const card = this.#genImageCard(media, { itemWidth, forceAutoplay: true });
                return card;
            };

            const cache = postId ? this.#cache.posts : this.#cache.images;
            const cached = cache.get(postId || imageId);
            if (cached) return showImage(cached);

            if (postId) {
                return this.api.fetchImages({ limit: 20, postId, period: 'AllTime' }).then(post => {
                    const items = post?.items ? new Set(post.items) : null;
                    if (items) cache.set(postId, items);
                    return showImage(items);
                }).catch(error => this.#genErrorPage(error?.message ?? 'Error'));
            }

            return this.api.fetchImageMeta(imageId).then(media => {
                if (media) cache.set(imageId, media);
                return showImage(media);
            }).catch(error => this.#genErrorPage(error?.message ?? 'Error'));
        }

        if (modelId) {
            const showModel = model => {
                const card = this.#genModelCard(model, { itemWidth: CONFIG.appearance.modelCard.width, itemHeight: CONFIG.appearance.modelCard.height, forceAutoplay: true, version: modelVersionId });
                return card;
            };

            if (this.#cache.models.has(modelId)) {
                const cached = this.#cache.models.get(modelId);
                if (cached) return showModel(cached);
                else return this.#genErrorPage(`No model with id ${modelId}`);
            }

            return this.api.fetchModelInfo(modelId).then(model => {
                if (model) this.#cache.models.set(modelId, model);
                return showModel(model);
            }).catch(error => {
                if (error?.message.startsWith('No model with id')) {
                    this.#cache.models.set(modelId, null); // Do not try to download again if there is no model with this ID
                }
                return this.#genErrorPage(error?.message ?? 'Error');
            });
        }

        if (articleId) {
            const showArticle = article => {
                const card = this.#genArticleCard(article, { itemWidth: CONFIG.appearance.modelCard.width, itemHeight: CONFIG.appearance.modelCard.height, forceAutoplay: true });
                return card;
            };

            if (this.#cache.articles.has(articleId)) {
                const cached = this.#cache.articles.get(articleId);
                if (cached) return showArticle(cached);
                else return this.#genErrorPage(`No article with id ${articleId}`);
            }

            return this.api.fetchArticle(articleId).then(article => {
                if (article) this.#cache.articles.set(articleId, article);
                return showArticle(article);
            }).catch(error => {
                if (error?.message.startsWith('No article with id')) {
                    this.#cache.articles.set(articleId, null); // Do not try to download again if there is no article with this ID
                }
                return this.#genErrorPage(error?.message ?? 'Error');
            });
        }
    }

    static #genModelPage(options) {
        const { model, version = null, state: navigationState = copyThis(this.#state) } = options;
        const modelVersion = version ? model.modelVersions.find(v => v.name === version || v.id === Number(version)) ?? model.modelVersions[0] : model.modelVersions[0];
        const page = createElement('div', { class: 'model-page', 'data-model-id': model.id, 'data-model-version-id': modelVersion.id });

        const cache = this.#cache.history.get(navigationState.id) ?? {};
        if (!cache.descriptionImages) cache.descriptionImages = new Map();

        // Field for transferring data about the current version and its information to the custom download script
        page.__exportData = { model, modelVersion };

        const currentBaseModel = modelVersion.baseModel || '';
        const modelVersionsByBaseModel = {};
        for (const version of model.modelVersions) {
            const baseModel = version.baseModel || '';
            if (!modelVersionsByBaseModel[baseModel]) modelVersionsByBaseModel[baseModel] = [];
            modelVersionsByBaseModel[baseModel].push(version);
        }
        const baseModels = Object.keys(modelVersionsByBaseModel);

        // Model name
        const cleanModelName = SETTINGS.cleanModelNames ? this.#clenaModelName(model.name, model.type) : model.name;
        const modelNameWrap = insertElement('div', page, { class: 'model-name' });
        const modelNameH1 = insertElement('h1', modelNameWrap, { class: 'model-name-header' });
        const modelNameH1Span = insertElement('span', modelNameH1, undefined, cleanModelName);
        if (SETTINGS.cleanModelNames && model.name !== cleanModelName) {
            modelNameH1Span.setAttribute('lilpipe-text', escapeHtml(model.name));
            modelNameH1Span.classList.add('model-name-cleared');
        }
        const statsList = [
            { icon: 'like', value: model.stats.thumbsUpCount, unit: 'like' },
            { icon: 'download', value: model.stats.downloadCount, unit: 'download' },
            // { icon: 'bookmark', value: model.stats.favoriteCount, unit: 'bookmark' }, // Always empty (API does not give a value, it is always 0)
            { icon: 'chat', value: model.stats.commentCount, unit: 'comment' },
        ];

        let availabilityBadge = null;
        if (modelVersion.availability !== 'Public') availabilityBadge = modelVersion.availability;
        if (!availabilityBadge && modelVersion.paidAccess?.endsAt) {
            if (modelVersion.paidAccess.endsAt > new Date().toISOString()) availabilityBadge = 'EarlyAccess';
            // modelVersion.paidAccess?.terms?.download?.price - still can be here, even if paidAccess.endsAt is already done
        }
        if (!availabilityBadge && modelVersion.paidAccess?.permanent) availabilityBadge = 'Paid';
        if (!availabilityBadge && (modelVersion.publishedAt ?? modelVersion.createdAt) > CONFIG.minDateForNewBadge) availabilityBadge = model.modelVersions.length > 1 ? 'Updated' : 'New';

        const statsFragment = this.#genStats(statsList);
        if (availabilityBadge) {
            const iconId = { 'EarlyAccess': 'thunder', 'Paid': 'thunder', 'Updated': 'arrow_up_alt', 'New': 'plus' }[availabilityBadge] ?? null;
            const badge = createElement('div', { class: `badge model-availability badge-with-value badge-value-${availabilityBadge}` }, window.languagePack?.text?.[availabilityBadge] ?? availabilityBadge);
            badge.prepend(getIcon(iconId || 'information'));
            if (availabilityBadge === 'EarlyAccess') {
                const earlyAccessDeadline = modelVersion.earlyAccessDeadline || modelVersion.paidAccess.endsAt;
                const endsAt = earlyAccessDeadline instanceof Date ? earlyAccessDeadline : new Date(earlyAccessDeadline);
                if (!isNaN(endsAt.getTime())) {
                    badge.setAttribute('lilpipe-text', `${endsAt.toLocaleDateString()} <span class="dark-text">${endsAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span> <br><relative-time datetime="${endsAt.toISOString()}"></relative-time>`);
                }
            }
            statsFragment.appendChild(badge);
        }
        modelNameH1.appendChild(statsFragment);

        // scroll to download buttons
        if (modelVersion.files.length) {
            const scrollToDownload = insertElement('button', modelNameWrap, { class: 'model-scroll-to-download' }, window.languagePack?.text?.toDownload || 'To files');
            insertElement('span', scrollToDownload, { class: 'badge-count' }, modelVersion.files.length);
            scrollToDownload.prepend(getIcon('arrow_down_alt'));
            if (availabilityBadge === 'EarlyAccess' || availabilityBadge === 'Paid') scrollToDownload.setAttribute('inert', '');
            scrollToDownload.addEventListener('click', () => {
                document.querySelector('.model-download-files')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            });
        }

        // Model sub name
        const createdAt = new Date(modelVersion.createdAt);
        const publishedAt = new Date(modelVersion.publishedAt || modelVersion.createdAt);
        const modelTagsWrap = insertElement('div', page, { class: 'badges model-tags' });
        const updateTags = tags => {
            modelTagsWrap.textContent = '';
            let categoryLink;
            const badTags = new Set(SETTINGS.blackListTags);
            const badTagIds = new Set(SETTINGS.blackListTagIds);
            tags.forEach(tag => {
                const a = insertElement('a', modelTagsWrap, { href: `#models?tag=${encodeURIComponent(tag.id ?? tag.name)}`, class: (badTags.has(tag.name) || badTagIds.has(tag.id)? 'badge error-text' : 'badge') }, tag.name);
                if (tag.name === currentBaseModel) categoryLink = a;
            });

            if (currentBaseModel && baseModels.length === 1) {
                if (!categoryLink) categoryLink = createElement('div', { class: 'badge' });
                categoryLink.textContent = this.#models.labels[currentBaseModel] ?? currentBaseModel;
                categoryLink.classList.add('model-category', 'separated-right');
                modelTagsWrap.prepend(categoryLink);
            }

            const isUpdated = Math.abs(+publishedAt - +createdAt) > 2 * 60 * 1000;
            const publishedDates = isUpdated ? [{ label: 'Updated', date: publishedAt }, { label: 'Published', date: createdAt }] : [{ label: 'Published', date: createdAt }];
            const relativeTime = this.#genRelativeTime(publishedDates, 24 * 60 * 60 * 1000);
            relativeTime.className = 'badge model-category separated-right';
            modelTagsWrap.prepend(relativeTime);
        };
        if (navigationState.model_tags || model.tags.join('').length <= 80) updateTags(model.tags);
        else {
            let currentLength = 0;
            const visibleTags = [];
            for (let i = 0; i < model.tags.length; i++) {
                const tag = model.tags[i];
                if (currentLength + tag.name.length > 80) break;
                visibleTags.push(tag);
                currentLength += tag.name.length;
            }
            updateTags(visibleTags);

            if (model.tags.length > visibleTags.length) {
                const showMore = insertElement('button', modelTagsWrap, { class: 'badge show-more' });
                showMore.appendChild(getIcon('arrow_down'));
                insertElement('span', showMore, { class: 'darker-text', style: 'font-size: .75em;' }, ` +${model.tags.length - visibleTags.length}`);
                showMore.addEventListener('click', () => {
                    this.setState({ model_tags: true });
                    updateTags(model.tags);
                }, { once: true });
            }
        }

        const getVersionHref = version => `#models?model=${encodeURIComponent(model.id)}&version=${encodeURIComponent(version.id)}`;

        const modelVersionSelector = insertElement('div', page, { class: 'model-versions' });
        const modelVersionSelectorMenu = insertElement('div', modelVersionSelector, { class: 'badges model-version-base-models' });
        const modelVersionSelectorList = insertElement('div', modelVersionSelector, { class: 'model-version-versions' });

        const applyFakeFocusSelector = (container, itemSelector = '.badge') => {
            if (!container) return;

            const items = container.querySelectorAll(itemSelector);
            const len = items.length;
            if (!len) return;

            let activeIndex = 0;
            for (let i = 0; i < len; i++) {
                if (items[i].classList.contains('active')) {
                    activeIndex = i;
                    break;
                }
            }

            for (let i = 0; i < len; i++) {
                items[i].setAttribute('tabindex', i === activeIndex ? '0' : '-1');
            }

            const setFocusIndex = (newIndex) => {
                if (newIndex === activeIndex) return;
                items[activeIndex].setAttribute('tabindex', '-1');
                activeIndex = newIndex;
                items[activeIndex].setAttribute('tabindex', '0');
                items[activeIndex].focus();
            };

            container.addEventListener('keydown', (e) => {
                if (e.ctrlKey || e.altKey || e.metaKey) return;

                let nextIndex = activeIndex;

                switch (e.key) {
                    case 'ArrowRight':
                    case 'ArrowDown':
                        e.preventDefault();
                        nextIndex = (activeIndex + 1) % len;
                        break;
                    case 'ArrowLeft':
                    case 'ArrowUp':
                        e.preventDefault();
                        nextIndex = (len + activeIndex - 1) % len;
                        break;
                    case 'Home':
                        e.preventDefault();
                        nextIndex = 0;
                        break;
                    case 'End':
                        e.preventDefault();
                        nextIndex = len - 1;
                        break;
                    default:
                        return;
                }

                setFocusIndex(nextIndex);
            });

            container.addEventListener('click', (e) => {
                const target = e.target.closest(itemSelector);
                if (!target || !container.contains(target)) return;

                for (let i = 0; i < len; i++) {
                    if (items[i] === target) {
                        setFocusIndex(i);
                        break;
                    }
                }
            });
        };

        const genBaseModelVersionsList = (container, baseModel = null) => {
            const isAll = baseModel === 'All';
            const modelVersions = isAll ? model.modelVersions : (modelVersionsByBaseModel[baseModel] || model.modelVersions);

            modelVersionSelectorMenu.querySelector('.active')?.classList.remove('active');
            modelVersionSelectorMenu.querySelector(`.badge[data-base-model="${CSS.escape(baseModel ?? '')}"]`)?.classList.add('active');

            container.textContent = '';
            const modelVersionsWrap = insertElement('div', container, { class: 'badges model-versions-list' });

            modelVersions.forEach(version => {
                const button = insertElement('a', modelVersionsWrap, { class: 'badge', href: getVersionHref(version), tabindex: -1, 'data-replace-history': '', 'data-draggable-title': this.#prepareTitle([ SETTINGS.cleanModelNames ? this.#clenaModelName(model.name, model.type) : model.name, version.name, version.baseModel ]) }, version.name);

                const isActive = version.id === modelVersion.id;
                const isDifferentBase = version.baseModel !== modelVersion.baseModel;
                const rawDate = version.publishedAt ?? version.createdAt;

                if (rawDate && !isActive) {
                    assignDynamicLilpipe(button, () => {
                        const updatedAt = new Date(rawDate);
                        if (isNaN(updatedAt.getTime())) return null;

                        const updatedLabel = window.languagePack?.text?.Updated ?? 'Updated';
                        const baseLabel = this.#models.labels[version.baseModel] ?? version.baseModel ?? 'Unknown base';

                        const fragment = new DocumentFragment();

                        // label and relative-time element
                        const row1 = createElement('div');
                        const bold = createElement('b', undefined, updatedLabel);
                        const relSpan = createElement('span', { class: 'dark-text' });
                        const relTime = createElement('relative-time', { datetime: updatedAt.toISOString() });
                        relSpan.append(' (', relTime, ')');
                        row1.append(bold, relSpan);

                        // Formatted date and time
                        const row2 = createElement('div', undefined, `${updatedAt.toLocaleDateString()} `);
                        const timeSpan = createElement('span', { class: 'dark-text' }, updatedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
                        row2.append(timeSpan);

                        fragment.append(row1, row2);

                        // Base model info
                        if (isDifferentBase) {
                            const row3 = createElement('div', { style: 'margin-block-start:.5em;' }, baseLabel);
                            fragment.append(row3);
                        }

                        return fragment;
                    });
                }

                if (version.publishedAt > CONFIG.minDateForNewBadge) button.classList.add('recently-updated');
                if (isDifferentBase) button.classList.add('different-basemodel');
                if (isActive) button.classList.add('active');
            });

            applyFakeFocusSelector(modelVersionsWrap);
        };

        if (baseModels.length > 1) {
            const showAllTab = model.modelVersions.length > 4;

            if (showAllTab) {
                const buttonAll = insertElement('button', modelVersionSelectorMenu, { class: 'badge base-model separated-right', 'data-base-model': 'All' }, window.languagePack?.text?.all || 'All');
                insertElement('span', buttonAll, { class: 'badge-count' }, model.modelVersions.length);
            }

            baseModels.forEach(baseModel => {
                const targetVersion = modelVersionsByBaseModel[baseModel][0];
                const label = this.#models.labels[baseModel] || baseModel;
                const link = insertElement('a', modelVersionSelectorMenu, { class: 'badge base-model', href: getVersionHref(targetVersion), 'data-base-model': baseModel, 'data-replace-history': '', 'data-draggable-title': this.#prepareTitle([ SETTINGS.cleanModelNames ? this.#clenaModelName(model.name, model.type) : model.name, targetVersion.name, targetVersion.baseModel ]) }, label);
                const count = modelVersionsByBaseModel[baseModel].length;
                if (count > 1) insertElement('span', link, { class: 'badge-count' }, count);
            });

            modelVersionSelectorMenu.addEventListener('click', e => {
                if (!(e.target instanceof HTMLElement)) return;
                if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;

                const target = e.target.closest('.base-model[data-base-model]');
                if (!target) return;

                const baseModel = target.getAttribute('data-base-model');

                if (baseModel === 'All') {
                    e.preventDefault();
                    if (!target.classList.contains('active')) {
                        genBaseModelVersionsList(modelVersionSelectorList, 'All');
                        this.setState({ selectedBaseModel: 'All' });
                    }
                    return;
                }

                if (baseModel === currentBaseModel) {
                    e.preventDefault();
                    if (!target.classList.contains('active')) {
                        genBaseModelVersionsList(modelVersionSelectorList, baseModel);
                        this.setState({ selectedBaseModel: baseModel });
                    }
                    return;
                }

                this.setState({ selectedBaseModel: baseModel });
            });

            const initialBaseModel = (showAllTab && navigationState.selectedBaseModel === 'All') ? 'All' : currentBaseModel;

            genBaseModelVersionsList(modelVersionSelectorList, initialBaseModel);
            applyFakeFocusSelector(modelVersionSelectorMenu, '.base-model');
        } else {
            modelVersionSelectorMenu.remove();
            genBaseModelVersionsList(modelVersionSelectorList, currentBaseModel);
        }

        // Model preview
        if (modelVersion.images?.length) {
            const modelPreviewWrap = insertElement('div', page, { class: 'model-preview' });
            const previewImagesSorted = modelVersion.images.filter(media => media.nsfwLevel <= SETTINGS.browsingLevel);
            const previewImages = previewImagesSorted.length ? previewImagesSorted : modelVersion.images;

            const maxWidth = (CONFIG.appearance.modelPage.carouselItemWidth + CONFIG.appearance.modelPage.carouselGap) * CONFIG.appearance.modelPage.carouselItemsCount - CONFIG.appearance.modelPage.carouselGap;
            const maxHeight = Math.round(this.windowHeight * .8);

            const previewList = previewImages.map((media, index) => {
                    const id = media.id ?? (media?.url?.match(/(\d+).\S{2,5}$/) || [])[1];
                    if (!media.id && id) media.id = id;
                    return { id: media.id, data: media, aspectRatio: this.#round(media.width/media.height) };
                });

            const generateMediaPreview = item => {
                const media = item.data;
                // meta always empty
                const element = media.id ? createElement('a', { href: media.id ? `#images?image=${encodeURIComponent(media.id)}&nsfw=${this.#convertNSFWLevelToString(media.nsfwLevel)}` : '', 'data-id': media.id ?? -1, tabindex: -1 }) : createElement('div');
                const mediaOptions = { media, width: item.width, height: item.height, loading: undefined, decoding: 'async', target: 'model-preview', allowAnimated: true };
                const mediaElement = media.nsfwLevel <= SETTINGS.browsingLevel ? this.#genMediaElement(mediaOptions) : this.#genMediaNSFWBlur(mediaOptions);
                element.appendChild(mediaElement);
                return element;
            };

            if (previewImages.length > 1) {
                const onCarouselScroll = currentId => {
                    // In this place, often, the images do not have normal ids...
                    // so you need to store the link...
                    const item = currentId !== undefined ? previewList.find(i => i.id === currentId) : null;
                    this.#state.carouselCurrentUrl = item?.data?.url;
                    this.setState({ carouselCurrentUrl: item?.data?.url });
                };

                const carouselCurrentId = this.#state.carouselCurrentUrl !== undefined ? previewList.findIndex(i => i?.data?.url === this.#state.carouselCurrentUrl) : -1;
                const carousel = new InfiniteCarousel(previewList, {
                    gap: CONFIG.appearance.modelPage.carouselGap,
                    viewportWidth: maxWidth,
                    viewportMaxHeight: maxHeight,
                    generator: generateMediaPreview,
                    active: carouselCurrentId !== -1 ? carouselCurrentId : 0,
                    onElementRemove: this.#onCardRemoved.bind(this),
                    onScroll: onCarouselScroll,
                    visibleCount: CONFIG.appearance.modelPage.carouselItemsCount,
                });
                modelPreviewWrap.appendChild(carousel.element);

                // Try to insert a picture from the previous page, if available
                for (let i = 0; i < CONFIG.appearance.modelPage.carouselItemsCount; i++) {
                    const element = carousel.getItemElementByIndex(i);
                    if (!element || !previewList[i]) break;
                    this.#genMediaPreviewFromPrevPage(element, previewList[i].id);
                }
            } else {
                const listItem = { ...previewList[0] };
                const width = listItem.data.width || 1;
                const height = listItem.data.height || 1;
                const sx = maxWidth / width;
                const sy = maxHeight / height;
                const scale = Math.min(sx, sy);
                listItem.width = Math.round(width  * scale);
                listItem.height = Math.round(height * scale);
                const mediaElement = generateMediaPreview(listItem);
                modelPreviewWrap.appendChild(mediaElement);
                modelPreviewWrap.classList.add('preview-single');
                if (previewList[0].id) this.#genMediaPreviewFromPrevPage(mediaElement, previewList[0].id);
            }
        }

        const mountDescription = (descriptionId, descriptionFragment, container) => {
            if (navigationState[`long_description_${descriptionId}`] || descriptionFragment.children.length < 40) {
                if (VirtualList.getItems(descriptionFragment).length > 400) fixDescriptionXL(descriptionId, descriptionFragment, container);
                else container.appendChild(descriptionFragment);
                return;
            }

            const MAX_MEASURE_COUNT = 60;
            const measureFragment = new DocumentFragment();
            const itemsToMeasure = Array.from(descriptionFragment.children).slice(0, MAX_MEASURE_COUNT);
            itemsToMeasure.forEach(child => measureFragment.appendChild(child));

            container.appendChild(measureFragment);
            container.classList.add('hide-long-description');

            const showMore = createElement('button', { class: 'show-more' });
            showMore.appendChild(getIcon('arrow_down'));
            container.appendChild(showMore);

            requestAnimationFrame(() => {
                if (navigationState.id !== this.#state.id) return;
                if (!container.isConnected) console.error('Container is not connected - can\'t measure.');

                const containerRect = container.isConnected ? container.getBoundingClientRect() : { height: 0 };

                if (containerRect.height === 0 || container.clientHeight === 0) {
                    if (descriptionFragment.hasChildNodes()) container.appendChild(descriptionFragment);
                    container.classList.remove('hide-long-description');
                    showMore.remove();
                    return;
                }

                const containerBottom = containerRect.top + container.clientHeight;

                let firstOverflowIndex = -1;
                for (let i = 0; i < itemsToMeasure.length; i++) {
                    if (itemsToMeasure[i].getBoundingClientRect().bottom > containerBottom + 1) {
                        firstOverflowIndex = i;
                        break;
                    }
                }

                const safetyBuffer = 2;
                const overflowElements = firstOverflowIndex !== -1 ? itemsToMeasure.slice(Math.max(0, firstOverflowIndex - safetyBuffer)) : [];

                if (overflowElements.length > 0) {
                    const overflowFragment = new DocumentFragment();
                    overflowElements.forEach(child => overflowFragment.appendChild(child));
                    descriptionFragment.insertBefore(overflowFragment, descriptionFragment.firstChild);
                } else {
                    if (descriptionFragment.hasChildNodes()) {
                        container.appendChild(descriptionFragment);
                        container.appendChild(showMore);
                    } else {
                        container.classList.remove('hide-long-description');
                        showMore.remove();
                        return;
                    }
                }

                showMore.addEventListener('click', () => {
                    this.#state[`long_description_${descriptionId}`] = true;
                    container.classList.remove('hide-long-description');
                    showMore.remove();

                    const totalItems = VirtualList.getItems(container).length + VirtualList.getItems(descriptionFragment).length;
                    if (totalItems > 400) {
                        const fullFragment = new DocumentFragment();;
                        while (container.firstChild) fullFragment.appendChild(container.firstChild);
                        fullFragment.appendChild(descriptionFragment);
                        fixDescriptionXL(descriptionId, fullFragment, container);
                    } else {
                        if (descriptionFragment.hasChildNodes()) container.appendChild(descriptionFragment);
                    }
                }, { once: true });
            });
        };
        const fixDescriptionXL = (id, description, container = description) => {
            const isMounted = description === container;
            let virtualScroll;
            if (SETTINGS.useLegacyVirtualList) {
                virtualScroll = this.#genFakeVirtualScroll(id, container, isMounted ? null : description);
            } else {
                virtualScroll = new VirtualList(container, { id, passive: true, content: isMounted ? null : description });
            }
            this.#addVirtualScroll(virtualScroll);
        };

        // Model version description block
        const modelVersionDescription = insertElement('div', page, { class: 'model-description model-version-description' });
        const modelVersionNameWrap = insertElement('h2', modelVersionDescription, { class: 'model-version' });
        insertElement('span', modelVersionNameWrap, undefined, modelVersion.name);
        const versionStatsList = [
            { icon: 'like', value: modelVersion.stats.thumbsUpCount, unit: 'like' },
            { icon: 'download', value: modelVersion.stats.downloadCount, unit: 'download' },
        ];
        modelVersionNameWrap.appendChild(this.#genStats(versionStatsList));

        // Creator
        if (model.creator) {
            const userInfo = {...model.creator};
            if (userInfo.username) userInfo.url = `#models?username=${userInfo.username}`;
            if (!userInfo.id) userInfo.id = model.userId;
            const userBLock = this.#genUserBlock(userInfo);
            if(!SETTINGS.autoplay) userBLock.classList.add('image-hover-play');
            modelVersionDescription.appendChild(userBLock);
            const draggableTitleBase = window.languagePack?.text?.models_from ?? 'Models from {username}';
            userBLock.querySelector('a')?.setAttribute('data-draggable-title', draggableTitleBase.replace('{username}', model.creator?.username || 'user'));
        }

        // Trigger words
        if (modelVersion.trainedWords?.length > 0) {
            const trainedWordsContainer = insertElement('div', modelVersionDescription, { class: 'trigger-words' });
            modelVersion.trainedWords.forEach(word => {
                // Remove commas at the end or beginning of the trigger, it seems that constructions like "some_tag, " are not what should be there
                // Add spaces after "," and "."
                if (!SETTINGS.disablePromptFormatting) {
                    word = word.trim();
                    if (word.startsWith(',')) word = word.slice(1);
                    if (word.endsWith(',')) word = word.slice(0, -1);
                    word = word.replace(/(,)(?!\s)/g, '$1 ');
                    word = word.trim();
                }

                const item = insertElement('code', trainedWordsContainer, { class: 'trigger-word' }, `${word} `);
                const copyButton = getIcon('copy');
                item.appendChild(copyButton);
                copyButton.addEventListener('click', () => {
                    toClipBoard(word);
                    notify(window.languagePack?.text?.copied ?? 'Copied');
                    console.log(`Trigger word: ${word}`);
                });
            });
        }

        // Version description
        if (modelVersion.description) {
            const modelVersionWrap = insertElement('div', modelVersionDescription, { class: 'model-description model-version-description-wrap' });
            const description = this.#analyzeModelDescriptionString(modelVersion.description);
            const modelVersionFragment = safeParseHTML(description);
            this.#analyzeModelDescription(modelVersionFragment, cache, modelVersion);
            if (SETTINGS.colorCorrection) {
                const options = {
                    color: CONFIG.theme.colors.text.base.rgb,
                    backgroundColor: CONFIG.theme.colors.bg.base.rgb
                };
                this.#analyzeTextColors(modelVersionFragment, options);
            }
            mountDescription('modelVersion', modelVersionFragment, modelVersionWrap);
        }

        // Model descrition
        if (model.description) {
            const modelDescription = insertElement('div', page, { class: 'model-description' });
            const description = this.#analyzeModelDescriptionString(model.description);
            const modelDescriptionFragment = safeParseHTML(description);
            this.#analyzeModelDescription(modelDescriptionFragment, cache, modelVersion);
            if(SETTINGS.colorCorrection) {
                const options = {
                    color: CONFIG.theme.colors.text.base.rgb,
                    backgroundColor: CONFIG.theme.colors.bg.body.rgb
                };
                this.#analyzeTextColors(modelDescriptionFragment, options);
            }
            mountDescription('model', modelDescriptionFragment, modelDescription);
        }

        // Download buttons
        if (modelVersion.files.length) {
            const downloadButtons = insertElement('div', page, { class: 'model-download-files' });
            if (availabilityBadge === 'EarlyAccess' || availabilityBadge === 'Paid') downloadButtons.setAttribute('inert', '');

            const seenHashes = new Set();
            const filesByType = new Map();

            const formatPriorityList = {
                'SafeTensor': 1,
                '': 1,
                'GGUF': 2,
                default: 3
            };

            for (let i = 0; i < modelVersion.files.length; i++) {
                const file = modelVersion.files[i];
                const hash = file.hashes?.SHA256 || file.hashes?.AutoV3 || file.hashes?.AutoV2;

                if (hash) {
                    if (seenHashes.has(hash)) continue;
                    seenHashes.add(hash);
                } else {
                    console.log('This file has no hashes', file);
                }

                // Shallow copy
                const fileCopy = { ...file };
                const format = file.metadata?.format || '';
                const fpKey = fileCopy.fpKey = `${file.metadata?.fp || ''}_${format}`;
                fileCopy.priority = formatPriorityList[format] ?? formatPriorityList.default;
                if (!fileCopy.name || typeof fileCopy.name !== 'string') fileCopy.name = '';

                const type = file.type || 'Other';
                let group = filesByType.get(type);
                if (!group) {
                    group = { files: [], quants: {} };
                    filesByType.set(type, group);
                }
                group.files.push(fileCopy);

                if (!group.quants[fpKey]) group.quants[fpKey] = { files: [], cache: null };
                group.quants[fpKey].files.push(fileCopy);
            }

            const fileNamePatterns = {};
            const prepareFileName = (fileName, fileQuants, container) => {
                const dotIndex = fileName.lastIndexOf('.');

                // File without extension
                if (dotIndex <= 0) {
                    insertTextNode(fileName, container);
                    return;
                }

                const extension = fileName.slice(dotIndex);
                const files = fileQuants?.files;
                const totalFiles = files ? files.length : 0;

                // Single file handling
                if (totalFiles <= 1) {
                    insertTextNode(fileName.slice(0, dotIndex), container);
                    insertElement('span', container, { class: 'darker-text' }, extension);
                    return;
                }

                if (!fileNamePatterns.compiled) {
                    fileNamePatterns.compiled = true;
                    fileNamePatterns.word = /[\p{L}\p{N}]+/gu;
                    fileNamePatterns.token = /[\p{L}\p{N}]+|[^\p{L}\p{N}]+/gu;
                    fileNamePatterns.isWord = /^[\p{L}\p{N}]+$/u;
                    // CamelCase/PascalCase, numbers, and non-alphanumeric
                    // const wordPattern = /\p{Lu}\p{Ll}+|\p{Lu}+(?!\p{Ll})|\p{Ll}+|\p{N}+/gu;
                    // const tokenPattern = /\p{Lu}\p{Ll}+|\p{Lu}+(?!\p{Ll})|\p{Ll}+|\p{N}+|[^\p{L}\p{N}]+/gu;
                }

                // Build word frequency cache for multiple files
                if (!fileQuants.cache) {
                    const seenInFileSet = new Set();
                    const wordCounts = new Map();
                    const wordPattern = fileNamePatterns.word;

                    for (let j = 0; j < totalFiles; j++) {
                        const fName = fileQuants.files[j].name || '';
                        const dIdx = fName.lastIndexOf('.');
                        const base = dIdx > 0 ? fName.slice(0, dIdx) : fName;

                        seenInFileSet.clear();
                        wordPattern.lastIndex = 0;

                        let match;
                        while ((match = wordPattern.exec(base)) !== null) {
                            seenInFileSet.add(match[0].toLowerCase());
                        }

                        for (const word of seenInFileSet) {
                            wordCounts.set(word, (wordCounts.get(word) || 0) + 1);
                        }
                    }

                    fileQuants.cache = { wordCounts, total: totalFiles };
                }

                const baseName = fileName.slice(0, dotIndex);
                fileNamePatterns.token.lastIndex = 0;
                const tokens = baseName.match(fileNamePatterns.token) || [baseName];
                const { wordCounts, total } = fileQuants.cache;

                let textBuffer = '';

                const flushTextBuffer = () => {
                    if (textBuffer) {
                        insertTextNode(textBuffer, container);
                        textBuffer = '';
                    }
                };

                const isWordPattern = fileNamePatterns.isWord;

                const tokenCount = tokens.length;
                for (let j = 0; j < tokenCount; j++) {
                    const token = tokens[j];
                    const isWord = isWordPattern.test(token);
                    const isDiff = isWord && (wordCounts.get(token.toLowerCase()) || 0) < total;

                    if (isDiff) {
                        flushTextBuffer();
                        insertElement('b', container, { class: 'file-quant-name-diff' }, token);
                    } else {
                        textBuffer += token;
                    }
                }

                flushTextBuffer();
                insertElement('span', container, { class: 'darker-text' }, fileName.slice(dotIndex));
            };

            filesByType.forEach((group, type) => {
                const { files, quants } = group;
                if (files.length > 1) {
                    const NAT_COLLATOR = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });
                    files.sort((a, b) => {
                        if (a.priority !== b.priority) return a.priority - b.priority;

                        const fpCompare = NAT_COLLATOR.compare(a.fpKey, b.fpKey);
                        if (fpCompare !== 0) return fpCompare;

                        return NAT_COLLATOR.compare(a.name, b.name);
                    });
                }

                const groupWrap = insertElement('div', downloadButtons, { class: 'download-group' });

                // Group Header
                const header = insertElement('div', groupWrap, { class: 'download-group-header' });
                insertElement('span', header, undefined, this.#types.labels[type] || type);
                if (files.length > 1) insertElement('span', header, { class: 'badge-count' }, `${files.length}`);

                // Group Files List
                const list = insertElement('div', groupWrap, { class: 'download-file-list' });

                for (let i = 0; i < files.length; i++) {
                    const file = files[i];
                    const metadata = file.metadata;
                    const formatString = metadata?.format === 'SafeTensor' || metadata?.format === 'Other' ? '' : metadata?.format;
                    const fpString = metadata?.fp || '';
                    const fileSize = filesizeToString(file.sizeKB * 1024);
                    const fileQuants = quants[file.fpKey];

                    const row = insertElement('div', list, { class: 'download-file-row' });

                    const fileDetails = insertElement('div', row, { class: 'file-details' });

                    if (fpString || formatString) {
                        const badgeContainer = insertElement('div', fileDetails, { class: 'file-badges badges' });
                        if (fpString) insertElement('span', badgeContainer, { class: 'badge badge-fp' }, fpString);
                        if (formatString) insertElement('span', badgeContainer, { class: 'badge badge-format' }, formatString);
                    }

                    const nameSpan = insertElement('span', fileDetails, { class: 'file-name' });
                    const fileName = file.name;

                    if (fileName) prepareFileName(fileName, fileQuants, nameSpan);
                    else insertTextNode(type, nameSpan);

                    const fileActions = insertElement('div', row, { class: 'file-actions' });
                    insertElement('span', fileActions, { class: 'file-size' }, fileSize);

                    const a = insertElement('a', fileActions, { class: 'link-button', target: '_blank', href: file.downloadUrl, 'lilpipe-delay': 600 }, ` ${ window.languagePack?.text?.download || 'Download'}`);
                    a.prepend(getIcon('download'));
                    if (file.type === 'Archive') a.appendChild(getIcon('file_zip'));

                    if (file.virusScanResult !== 'Success') {
                        a.classList.add('link-warning');
                        const lilpipeText = `<b>${escapeHtml(file.virusScanMessage ?? file.virusScanResult)}</b>`;
                        a.setAttribute('lilpipe-text', lilpipeText);
                        a.appendChild(getIcon('warning'));
                    }

                    if (fileName) a.setAttribute('data-filename', fileName);
                }
            });
        }


        // Comments
        if (EXTENSION_INSTALLED) { // model.stats?.commentCount often 0, so skip the check
            const commentsWrap = insertElement('div', page, { class: 'model-comments' });
            const timeline = model.modelVersions.map(version => {
                return {
                    date: version.publishedAt,
                    label: version.name
                };
            });
            const commentsTitle = insertElement('h2', commentsWrap, { style: 'justify-content: center;' }, window.languagePack?.text?.comments ?? 'Comments');
            commentsTitle.prepend(getIcon('chat'));

            const { element: commentsElement, promise } = this.#genComments({ entityId: model.id, entityType: 'model', timeline, opCreator: model.creator?.username || null, state: navigationState });
            commentsWrap.appendChild(commentsElement);
        }

        // Open in CivitAI
        insertElement('a', page, { href: `${CONFIG.civitai_url}/models/${model.id}?modelVersionId=${modelVersion.id}`, target: '_blank', class: 'link-button link-open-civitai external-link'}, window.languagePack?.text?.openOnCivitAI ?? 'Open CivitAI');

        return page;
    }

    static #genImageFullPage(media) {
        const fragment = new DocumentFragment();

        const cachedPostInfo = this.#cache.posts.get(`${media.postId}`);
        const postInfo = cachedPostInfo ?? new Set([media]);
        const mediaById = new Map();

        const carouselItems = [];
        const mediaGenerator = item => {
            const media = item.data;
            const mediaElement = this.#genMediaElement({ media, className: 'media-full-preview', width: media.width, target: 'full-image', autoplay: true, original: true, controls: true, decoding: 'async', playsinline: false, setMediaElementOriginalSizes: true });
            return mediaElement;
        };
        if (postInfo.size > 1) {
            postInfo.forEach(item => {
                mediaById.set(item.id, item);
                carouselItems.push({ id: item.id, data: item, aspectRatio: this.#round(item.width/item.height), index: carouselItems.length });
            });
        }

        const insertMeta = (media, container) => {
            const title = (window.languagePack?.text?.image_by ?? 'Image by {username}').replace('{username}', media.username);

            // Creator and Created At
            const creator = this.#genUserBlock({ id: media.user?.id ?? media.userId ?? null, username: media.username, url: `#images?username=${media.username}` });
            if (media.createdAt) {
                const createdAt = new Date(media.createdAt);
                const relativeTime = this.#genRelativeTime([{ label: 'Published', date: createdAt }]);
                relativeTime.className = 'image-created-time';
                creator.appendChild(relativeTime);
            }
            const draggableTitleBase = window.languagePack?.text?.images_from ?? 'Images from {username}';
            creator.querySelector('a')?.setAttribute('data-draggable-title', draggableTitleBase.replace('{username}', media.username || 'user'));
            container.appendChild(creator);

            // Stats
            const stats = media.stats;
            const statsList = [
                { iconString: '👍', value: stats.likeCount, unit: 'like' },
                { iconString: '👎', value: stats.dislikeCount, unit: 'dislike' },
                { iconString: '😭', value: stats.cryCount, unit: 'cry' },
                { iconString: '❤️', value: stats.heartCount, unit: 'heart' },
                { iconString: '🤣', value: stats.laughCount, unit: 'laugh' },
                { iconString: '💬', value: stats.commentCount, unit: 'comment' },
            ];
            const statsFragment = this.#genStats(statsList, true);

            // NSFW LEvel
            const nsfwLevel = typeof media.nsfwLevel === 'number' ? this.#convertNSFWLevelToString(media.nsfwLevel) : media.nsfwLevel;
            if (nsfwLevel !== 'None') {
                const nsfwBadge = createElement('div', { class: `image-nsfw-level nsfw-level-${nsfwLevel} badge separated-right` }, nsfwLevel);
                statsFragment.prepend(nsfwBadge);
            }

            container.appendChild(statsFragment);

            // Post link
            if (!cachedPostInfo || cachedPostInfo.size > 1) {
                const postLink = insertElement('a', container, { class: 'link-button image-post', href: `#images?post=${media.postId}` });
                postLink.appendChild(getIcon('image'));
                postLink.appendChild(document.createTextNode(window.languagePack?.text?.view_post ?? 'View Post'));
                if (cachedPostInfo) postLink.prepend(document.createTextNode(cachedPostInfo.size));
                else if (!SETTINGS.disablePostAutoload) {
                    const textNode = document.createTextNode('?');
                    postLink.prepend(textNode);
                    this.api.fetchImages({ postId: media.postId, period: 'AllTime' }).then(data => {
                        if (!data.items.length) {
                            textNode.nodeValue = '?';
                            return;
                        }
                        const post = new Set(data.items);
                        this.#cache.posts.set(`${media.postId}`, post);
                        textNode.nodeValue = String(post.size);
                    });
                }
            }

            const tagsBlock = insertElement('div', container, { class: 'badges image-tags' });
            const updateTags = tags => {
                tagsBlock.textContent = '';
                const badTags = new Set(SETTINGS.blackListTags);
                const badTagIds = new Set(SETTINGS.blackListTagIds);
                tags.forEach(tag => {
                    insertElement('div', tagsBlock, { class: (badTags.has(tag.name) || badTagIds.has(tag.id)? 'badge error-text' : 'badge'), 'data-id': tag.id }, tag.name);
                });
            };

            if (media.tags && Array.isArray(media.tags) && media.tags.length) {
                if (this.#state.media_tags || media.tags.join('').length <= 80) updateTags(media.tags);
                else {
                    let currentLength = 0;
                    const visibleTags = [];
                    for (let i = 0; i < media.tags.length; i++) {
                        const tag = media.tags[i];
                        if (currentLength + tag.name.length > 80) break;
                        visibleTags.push(tag);
                        currentLength += tag.name.length;
                    }
                    updateTags(visibleTags);

                    if (media.tags.length > visibleTags.length) {
                        const showMore = insertElement('button', tagsBlock, { class: 'badge show-more' });
                        showMore.appendChild(getIcon('arrow_down'));
                        insertElement('span', showMore, { class: 'darker-text', style: 'font-size: .75em;' }, ` +${media.tags.length - visibleTags.length}`);
                        showMore.addEventListener('click', () => {
                            this.setState({ media_tags: true });
                            updateTags(media.tags);
                        }, { once: true });
                    }
                }
            } else if (EXTENSION_INSTALLED) {
                const loadTags = async (button = null) => {
                    let indicator;
                    const promise = this.api.fetchVotableTags(media.id, 'image');
                    Promise.race([
                        promise,
                        new Promise(r => setTimeout(() => r('timeout'), CONFIG.timers.cacheWaitMax))
                    ])
                    .then(r => {
                        if (button) button.remove();
                        if (r === 'timeout') {
                            indicator = this.genLoadingIndicator();
                            tagsBlock.appendChild(indicator);
                            return promise;
                        }
                        return r;
                    })
                    .then(updateTags)
                    .catch(error => insertElement('span', tagsBlock, { class: 'error-text' }, error?.message || 'Unknown error'))
                    .finally(() => indicator?.remove());
                };
                if (!SETTINGS.disableTagsAutoload) loadTags();
                else {
                    const button = insertElement('button', tagsBlock, { class: 'link-button', style: 'margin-inline: auto; height: 2em;' }, window.languagePack?.text?.loadTags ?? 'Load Tags');
                    button.prepend(getIcon('tag'));
                    button.addEventListener('click', () => {
                        button.setAttribute('inert', '');
                        loadTags(button);
                    });
                }
            } else {
                tagsBlock.remove();
            }

            // Generation info
            if (media.meta) {
                // For some reason the API started returning meta.meta...
                const meta = media.meta?.meta && Object.keys(media.meta).length < 4 ? media.meta?.meta : media.meta;
                if (media.modelVersionIds) meta.modelVersionIds = [...media.modelVersionIds];
                if (meta.error) insertElement('div', container, { class: 'error-text', style: 'text-align:center;' }, `Error: ${meta.error}`);
                else container.appendChild(this.#genImageGenerationMeta(meta, media));
            }
            else insertElement('div', container, { style: 'text-align:center;' }, window.languagePack?.text?.noMeta ?? 'No generation info');

            // Comments
            if (EXTENSION_INSTALLED && media.stats?.commentCount) {
                const { element: commentsElement, promise } = this.#genComments({ entityId: media.id, entityType: 'image', sort: 'Oldest', opCreator: media.username || null });
                container.appendChild(commentsElement);
            }

            // Open in CivitAI
            insertElement('a', container, { href: `${CONFIG.civitai_url}/images/${media.id}`, target: '_blank', class: 'link-button link-open-civitai external-link' }, window.languagePack?.text?.openOnCivitAI ?? 'Open CivitAI');

            return { title };
        };

        // Full image
        const mediaElement = mediaGenerator(carouselItems[0] || { id: media.id, data: media });
        if (media.type === 'video') {
            playVideo(mediaElement, 'data-autoplay').catch(() => null);
        }
        // Try to insert a picture from the previous page, if available
        this.#genMediaPreviewFromPrevPage(mediaElement, media.id);

        const videoSettingsKey = 'civitai-lite-viewer--video-settings';
        const loadVideoSettings = () => {
            try {
                const parsed = JSON.parse(localStorage.getItem(videoSettingsKey) || '{}');
                return {
                    volume: Number.isFinite(Number(parsed.volume)) ? Number(parsed.volume) : 0,
                    muted: Boolean(parsed.muted)
                };
            } catch {
                return { volume: 0, muted: false };
            }
        };
        const saveVideoSettings = () => {
            localStorage.setItem(videoSettingsKey, JSON.stringify(videoSettings));
        };
        const videoSettings = loadVideoSettings();

        const setVolume = (video, fade = true) => {
            if (!video || !video.isConnected) return;
            if (video._fadeTimer) clearInterval(video._fadeTimer);

            const { volume: targetVolume, muted: isMuted } = videoSettings;

            if (isMuted) {
                video.volume = targetVolume;
                video.muted = true;
                return;
            }

            video.muted = false;

            if (!fade) {
                video.volume = targetVolume;
                return;
            }

            const duration = 1000;
            const step = 0.05;
            const startVolume = video.volume;
            const delta = Math.abs(targetVolume - startVolume);

            if (delta < 0.01) {
                video.volume = targetVolume;
                return;
            }

            const steps = Math.max(1, Math.ceil(delta / step));
            const interval = duration / steps;

            video._fadeTimer = setInterval(() => {
                if (!video.isConnected || !document.contains(video)) {
                    clearInterval(video._fadeTimer);
                    video._fadeTimer = null;
                    return;
                }

                if (video.volume < targetVolume) {
                    video.volume = Math.min(video.volume + step, targetVolume);
                } else if (video.volume > targetVolume) {
                    video.volume = Math.max(video.volume - step, targetVolume);
                } else {
                    clearInterval(video._fadeTimer);
                    video._fadeTimer = null;
                }
            }, interval);
        };
        const addVideoListeners = video => {
            if (video._hasListeners) return;

            video.addEventListener('volumechange', () => {
                if (video._fadeTimer) return;

                videoSettings.volume = video.volume;
                videoSettings.muted = video.muted;
                saveVideoSettings();
            });

            video._hasListeners = true;
        };
        const waitVideoCreation = mediaElement => {
            return new Promise(resolve => {
                if (!mediaElement.classList.contains('media-video')) return resolve(null);
                const poster = mediaElement.querySelector('.media-element');
                const observer = new MutationObserver(() => {
                    if (!mediaElement.contains(poster)) {
                        observer.disconnect();
                        const video = mediaElement.querySelector('video');
                        if (video) addVideoListeners(video);
                        resolve(video || null);
                    }
                });

                observer.observe(mediaElement, { childList: true, subtree: false });
            });
        };
        if (media.type === 'video') waitVideoCreation(mediaElement).then(video => setVolume(video, true));

        fragment.appendChild(mediaElement);


        const metaContainer = createElement('div', { class: 'media-full-meta' });
        const { title } = insertMeta(media, metaContainer);
        fragment.appendChild(metaContainer);

        return { element: fragment, title };
    }

    static #genComments(options) {
        const { entityId, entityType, opCreator = null, sort = 'Newest', timeline: timelineRaw = [], state: navigationState = copyThis(this.#state) } = options;

        if (!EXTENSION_INSTALLED || !entityId || !entityType) {
            const errorMessage = EXTENSION_INSTALLED ? 'No entity or id' : 'Cant find API-Bridge';
            const element = createElement('p', { class: 'error-text' }, errorMessage);
            return { element };
        }

        const navCache = this.#cache.history.get(navigationState.id) ?? {};
        const key = `comments_${entityType}_${entityId}`;
        if (!navCache[key]) navCache[key] = {};
        const cache = navCache[key];
        if (!this.#state[key]) this.#state[key] = {};
        const state = this.#state[key];

        if (!cache.commentsById) cache.commentsById = {};

        const timeline = sort === 'Newest' && timelineRaw.length > 0 ? timelineRaw.map(a => {
            const date = a.date instanceof Date ? a.date : new Date(a.date);
            if (isNaN(date.getTime())) return { date: null, label: '' };

            return {
                date,
                dateISO: date.toISOString(),
                label: a.label || ''
            };
        }).filter(a => a.date && a.label).sort((a, b) => b.date - a.date) : [];

        const container = createElement('div', { class: 'comments-list' });

        let query;

        const loadItems = ({ cursor = null, commentId = undefined } = {}) => {
            if (commentId !== undefined) {
                return cache.commentsById[commentId] ?? this.api.fetchComment({ id: commentId, entityId, entityType }).then(comment => {
                    cache.commentsById[commentId] = comment;
                    return comment;
                });
            }

            if (!cursor) {
                query = {
                    limit: CONFIG.perRequestLimits.comments,
                    sort,
                    period: 'AllTime',
                    entityId,
                    entityType
                };
                state.filter = JSON.stringify(query);

                if (cache.filter === state.filter && cache.items?.length) {
                    this.#log('Loading comments (nav cache)');

                    return {
                        items: cache.items,
                        cursor: cache.nextCursor ?? null
                    };
                } else {
                    cache.items = [];
                    cache.nextCursor = null;
                    cache.filter = null;
                }
            } else query.cursor = cursor;


            return this.api.fetchComments(query).then(data => {
                cursor = data.metadata?.nextCursor ?? null;

                cache.nextCursor = cursor;
                cache.filter = state.filter;
                cache.items = cache.items?.concat(data.items) ?? data.items;

                return { cursor, items: data.items };
            });
        };

        const spamRegex = {
            spaces: /\s+/g,
            words: /[\p{L}\p{N}]{2,}/gu,
            repeated: /(.)\1{8,}/u,
            emoji: /\p{Extended_Pictographic}/u,
            letters: /\p{L}/u
        };
        const spamDetect = fragment => {
            const text = (fragment.textContent || '').replace(spamRegex.spaces, ' ').trim();

            // > 3k symbols - spam
            if (text.length > 3000) return hideSpam(fragment, text);

            let score = 0;
            const lower = text.toLowerCase();

            // --- word repetition ---
            const words = lower.match(spamRegex.words);

            if (words && words.length > 8) {
                const freq = new Map();
                let maxRepeat = 0;

                for (let i = 0; i < words.length; i++) {
                    const word = words[i];
                    const count = (freq.get(word) || 0) + 1;
                    freq.set(word, count);
                    if (count > maxRepeat) maxRepeat = count;
                }

                if (maxRepeat >= 5) score += 4;

                if (freq.size / words.length < 0.35) score += 3;
            }


            // repeated symbols
            if (spamRegex.repeated.test(text)) score += 3;

            // --- capslock + emoji ---
            let letters = 0;
            let upper = 0;
            let emojiCount = 0;

            for (const ch of text) {
                // emoji
                if (spamRegex.emoji.test(ch)) {
                    emojiCount++;
                    continue;
                }

                // letters
                if (spamRegex.letters.test(ch)) {
                    letters++;

                    if (ch === ch.toUpperCase() && ch !== ch.toLowerCase()) {
                        upper++;
                    }
                }
            }

            // capslock
            if (letters > 20 && upper / letters > 0.55) score += 2;

            // emoji flood
            if (emojiCount >= 20) score += 4;
            else if (emojiCount >= 10) score += 2;

            if (score >= 6) return hideSpam(fragment, text);

            return false;


            function hideSpam(fragment, previewText) {
                const originalNodes = Array.from(fragment.childNodes, node => node);

                const wrapper = createElement('div', { class: 'spam-hidden' });
                const button = createElement('button');
                button.textContent = `Spam hidden — show (${previewText.slice(0, 80)}${previewText.length > 80 ? "…" : ""})`;

                button.addEventListener("click", () => {
                    wrapper.replaceChildren(...originalNodes);
                }, { once: true });

                wrapper.append(button);
                fragment.replaceChildren(wrapper);

                return true;
            }
        };

        const genTimeLilpipe = date => `<div>${date.toLocaleDateString()} <span class="dark-text">${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span></div>`;

        const replaceStickerPlaceholder = (placeholder, info) => {
            const el = createElement('div', { class: 'sticker', 'data-id': info.id, 'lilpipe-text': info.name || info.slug || info.id });
            const widthBase = 128;
            const width = this.#getNearestServerSize(Math.round(widthBase * this.#devicePixelRatio));
            const src = info.url.replace('/width=128/', info.animated ? `/anim=true,optimized=true,width=${width}/` : `/optimized=true,width=${width}/`);
            insertElement('img', el, { class: 'sticker-img', decoding: 'async', loading: 'lazy', src });
            placeholder.replaceWith(el);
        };
        const resolveStickers = async list => {
            const cached = this.#cache.stickers;
            const toLoad = new Set();
            const toReplace = [];

            for (const s of list) {
                if (cached.has(s.id)) replaceStickerPlaceholder(s.placeholder, cached.get(s.id));
                else {
                    toLoad.add(s.id);
                    toReplace.push(s);
                }
            }

            const resolved = await this.api.fetchStickers(Array.from(toLoad));
            for (const s of resolved) cached.set(s.id, s);

            for (const s of toReplace) {
                if (cached.has(s.id)) replaceStickerPlaceholder(s.placeholder, cached.get(s.id));
                else console.log('[DEBUG] there no sticker after loading', s.id);
            }
        };

        const insertItems = (items, container, cursor = null) => {
            const fragment = new DocumentFragment();

            this.#log('Loaded comments', items);

            if (!items.length) {
                insertElement('div', container, { class: 'replies-empty' }, '...');
                return;
            }

            const stickersToResolve = [];

            items.forEach(item => {
                while (timeline[0] && timeline[0].dateISO > item.createdAt) {
                    const markItem = timeline[0];
                    timeline.splice(0, 1);
                    const date = markItem.date;
                    const mark = insertElement('div', fragment, { class: 'comment-timeline-mark' }, markItem.label);
                    insertTextNode(' (', mark);
                    insertElement('relative-time', mark, { datetime: markItem.dateISO, 'lilpipe-text': genTimeLilpipe(date) });
                    insertTextNode(')', mark);
                }

                const parentSelector = `.comment[data-id="${item.parentId}"] .replies-list`;
                const parent = item.parentId ? fragment.querySelector(parentSelector) || container.querySelector(parentSelector) || fragment : fragment;

                const card = insertElement('div', parent, { class: 'comment', 'data-id': item.id });

                // Header: User Info + Meta
                const header = insertElement('div', card, { class: 'comment-header' });
                const isOp = opCreator !== null && (item.user.username === opCreator || item.user.id === opCreator);
                header.appendChild(this.#genUserBlock({ ...item.user, group: isOp ? 'OP' : null, imageSize: 36 }));

                const meta = insertElement('div', header, { class: 'comment-meta' });
                const date = new Date(item.createdAt);
                insertElement('relative-time', meta, { class: 'comment-date', datetime: item.createdAt, 'lilpipe-text': genTimeLilpipe(date) });

                // Content
                const contentBlock = insertElement('div', card, { class: 'comment-content model-description' });
                const content = safeParseHTML(item.content);
                spamDetect(content);
                this.#analyzeModelDescription(content, cache);

                if (SETTINGS.colorCorrection) {
                    const options = {
                        color: CONFIG.theme.colors.text.base.rgb,
                        backgroundColor: CONFIG.theme.colors.bg.base.rgb
                    };
                    this.#analyzeTextColors(content, options);
                }
                contentBlock.appendChild(content);

                const stickers = contentBlock.querySelectorAll('.sticker[data-id]');
                for (const sticker of stickers) {
                    stickersToResolve.push({ placeholder: sticker, id: Number(sticker.getAttribute('data-id')) });
                }

                // Footer: Reactions + Reply Button
                const footer = insertElement('div', card, { class: 'comment-footer' });

                if (Object.keys(item.reactions).some(key => item.reactions[key])) {
                    const statsContainer = this.#genStats([
                        { iconString: '👍', value: item.reactions.Like, unit: 'like' },
                        { iconString: '👎', value: item.reactions.Dislike, unit: 'dislike' },
                        { iconString: '😭', value: item.reactions.Cry, unit: 'cry' },
                        { iconString: '❤️', value: item.reactions.Heart, unit: 'heart' },
                        { iconString: '🤣', value: item.reactions.Laugh, unit: 'laugh' },
                    ], true);
                    statsContainer.classList.add('comment-stats');
                    footer.appendChild(statsContainer);
                }

                // Replies Logic
                if (item.commentsCount > 0) { // || item.threadId
                    const repliesToggle = insertElement('button', footer, { class: 'replies-toggle' },  (window.languagePack?.text?.repliesWithCount ?? `Replies ({count})`).replace('{count}', item.commentsCount||'?'));
                    repliesToggle.prepend(getIcon('chat'));
                    const repliesContainer = insertElement('div', card, { class: 'replies-list', style: 'display: none;' });

                    const commentKey = `comment_${item.id}_isOpened`;
                    const toggle = () => {
                        const isHidden = repliesContainer.style.display === 'none';
                        repliesContainer.style.display = isHidden ? 'flex' : 'none';

                        state[commentKey] = isHidden;

                        if (!isHidden || repliesContainer.hasChildNodes()) return;

                        const result = loadItems({ commentId: item.id });
                        if (result instanceof Promise) {
                            let indicator;
                            Promise.race([
                                result,
                                new Promise(r => setTimeout(() => r('timeout'), CONFIG.timers.cacheWaitMax))
                            ])
                            .then(r => {
                                if (r === 'timeout') {
                                    indicator = this.genLoadingIndicator();
                                    repliesContainer.appendChild(indicator);
                                    return result;
                                }
                                return r;
                            })
                            .then(comment => insertItems(comment.comments, repliesContainer))
                            .catch(e => {
                                insertItems([], repliesContainer);
                                insertElement('span', repliesContainer, { class: 'error-text' }, `Error: ${e?.message ?? 'error generating comments'}`);
                            })
                            .finally(() => indicator?.remove());
                            return;
                        }

                        insertItems(result.comments, repliesContainer);
                    };

                    repliesToggle.addEventListener('click', toggle);
                    if (state[commentKey] && cache.commentsById[item.id]) toggle();
                }

                if (!footer.hasChildNodes()) footer.remove();
            });

            if (cursor) {
                const button = insertElement('button', fragment, { class: 'link-button', style: 'height: 2em;' }, window.languagePack?.text?.loadMore ?? 'Load More');
                button.prepend(getIcon('chat'));
                button.addEventListener('click', () => {
                    button.setAttribute('inert', '');
                    loadComments(cursor, button);
                }, { once: true });
            }

            if (stickersToResolve.length) resolveStickers(stickersToResolve);

            container.appendChild(fragment);
        };

        let promise = null;
        const loadComments = (cursor = null, button = null) => {
            const result = loadItems({ cursor });

            if (result instanceof Promise) {
                let indicator;
                return Promise.race([
                    result,
                    new Promise(r => setTimeout(() => r('timeout'), CONFIG.timers.cacheWaitMax))
                ])
                .then(r => {
                    if (button) button.remove();
                    if (r === 'timeout') {
                        indicator = this.genLoadingIndicator();
                        container.appendChild(indicator);
                        return result;
                    }
                    return r;
                })
                .then(result => {
                    insertItems(result.items, container, result.cursor);
                    state.isLoaded = true;
                })
                .catch(e => {
                    insertItems([], container);
                    insertElement('span', container, { class: 'error-text' }, `Error: ${e?.message ?? 'error generating comments'}`);
                })
                .finally(() => indicator?.remove());
            } else {
                if (button) button.remove();
            }

            insertItems(result.items, container, result.cursor);
            state.isLoaded = true;
        }
        if (!SETTINGS.disableCommentsAutoload || state.isLoaded) promise = loadComments();
        else {
            const button = insertElement('button', container, { class: 'link-button', style: 'height: 2em;' }, window.languagePack?.text?.loadComments ?? 'Load Comments');
            button.prepend(getIcon('chat'));
            button.addEventListener('click', () => {
                button.setAttribute('inert', '');
                loadComments(null, button);
            }, { once: true });
        }

        return { element: container, promise };
    }

    static #genInfinityScroll(options) {
        const { layoutConfig, loadItems, prepareItems, onPointerDown, genEndButtons, labels = {} } = options;
        let promise = null, cursor, firstDraw = false, hiddenItems = 0, emptyResultAttempts = 0;

        const REQUEST_MIN_INTERVAL = 1000;
        const REQUEST_MIN_DELAY = 6000;
        const REQUEST_BEFORE_DELAY = 3;
        let lastRequestTimestamps = []; // 3 timestumps (x REQUEST_BEFORE_DELAY)

        const element = createElement('div', { class: 'cards-list' });

        if (onPointerDown) {
            element.addEventListener('pointerdown', e => {
                const a = e.target.closest('a[data-id]');
                const id = Number(a?.getAttribute('data-id'));
                onPointerDown(id);
            }, { capture: true });
        }

        layoutConfig.passive = true;

        const layout = new MasonryLayout(element, layoutConfig);

        const scheduleRetry = ({ attempt, maxAttempts = 7, retryAfter = 0, errorBlock, callback }) => {
            const attemptText = window.languagePack?.text?.retryAttempt || 'Attempt';

            if (attempt >= maxAttempts || attempt < 0) {
                insertElement('span', errorBlock, { class: 'dark-text' }, `${attemptText} ${attempt} / ${maxAttempts}`);
                return;
            }

            if (attempt > 3) {
                insertElement('span', errorBlock, { class: 'dark-text' }, `${attemptText} ${attempt} / ${maxAttempts}`);

                const button = insertElement('button', errorBlock, { inert: '' }, window.languagePack?.text?.retry || 'Retry');
                button.prepend(getIcon('reload'));
                button.addEventListener('click', () => callback(attempt), { once: true });

                setTimeout(() => button.removeAttribute('inert'), 500 * attempt * attempt);
                return;
            }

            const delay = Math.max(2000 * attempt * attempt, retryAfter) + Math.random() * 2000;

            const timerSpan = insertElement('span', errorBlock, { class: 'dark-text' }, `${attemptText} ${attempt} / ${maxAttempts} (`);
            insertElement('relative-time', timerSpan, { datetime: new Date(Date.now() + delay) });
            timerSpan.appendChild(document.createTextNode(')'));

            insertElement('div', errorBlock, { class: 'error-block-retry-bar', style: `--delay: ${delay}ms;` });
            setTimeout(() => callback(attempt), delay);
        };

        const loadMore = (attempts = 0) => {
            if (!cursor) return;

            const pageNavigation = this.#pageNavigation;
            const now = Date.now();
            lastRequestTimestamps = lastRequestTimestamps.filter(time => now - time < REQUEST_MIN_DELAY);
            const lastRequestTime = lastRequestTimestamps[lastRequestTimestamps.length - 1] || 0;
            const timeSinceLastRequest = now - lastRequestTime;
            const intervalWaitTime = REQUEST_MIN_INTERVAL - timeSinceLastRequest;
            let windowWaitTime = 0;
            if (lastRequestTimestamps.length >= REQUEST_BEFORE_DELAY) {
                const oldestBurstTime = lastRequestTimestamps[0];
                windowWaitTime = REQUEST_MIN_DELAY - (now - oldestBurstTime);
            }
            const totalWaitTime = Math.max(intervalWaitTime, windowWaitTime);
            if (totalWaitTime > 0) {
                return new Promise(resolve => setTimeout(() => {
                    if (pageNavigation !== this.#pageNavigation) return;
                    resolve(loadMore(attempts));
                }, totalWaitTime));
            }
            lastRequestTimestamps.push(Date.now());

            const result = loadItems({ cursor });

            element.classList.remove('error');
            element.querySelectorAll('.error-block').forEach(block => block.remove());

            if (!(result instanceof Promise)) {
                cursor = result.cursor;
                insertItems(result.items);
                return;
            }

            document.getElementById('page-loading-bar')?.remove();
            insertElement('div', document.body, { id: 'page-loading-bar' });
            return result.then(result => {
                if (pageNavigation !== this.#pageNavigation) return;
                document.getElementById('page-loading-bar')?.remove();
                cursor = result.cursor;
                insertItems(result.items);
            }).catch(error => {
                if (pageNavigation !== this.#pageNavigation) return;
                document.getElementById('page-loading-bar')?.remove();
                console.error(error);
                console.error('Failed to fetch items:', error?.message ?? error);
                element.classList.add('error');

                const badRequest = error?.message?.startsWith('Invalid ');
                if (badRequest) {
                    const errorBlock = this.#genErrorPage(error?.message ?? 'Error');
                    element.appendChild(errorBlock);
                    return;
                }

                const is429 = error.cause?.status === 429;
                const error_detail = error.cause?.detail || '';
                const errorBlock = this.#genErrorPage(is429 ? `Error 429: Rate limit.${error_detail ? ` ${error_detail}` : ''}` : error?.message ?? 'Error');
                element.appendChild(errorBlock);

                // Retry attempts
                const retryAfter = Math.min(error.cause?.retry_after || 0, 360) * 1000;
                const loadMoreAttempt = () => {
                    if (pageNavigation !== this.#pageNavigation) return;
                    const loadMoreTrigger = createElement('div', { id: 'load-more' });
                    loadMoreTrigger.appendChild(Controller.genLoadingIndicator());
                    element.appendChild(loadMoreTrigger);
                    loadMore(attempts + 1).finally(() => loadMoreTrigger.remove());
                };

                scheduleRetry({
                    attempt: attempts,
                    retryAfter,
                    errorBlock,
                    callback: loadMoreAttempt
                });

                return;
            });
        };

        const insertItems = items => {
            const result = prepareItems(items);
            items = result.items;
            hiddenItems += result.hidden;

            // Stop download attempts if too many (all, several times in a row) are hidden
            if (items.length > 0) emptyResultAttempts = 0;
            else emptyResultAttempts++;
            if (emptyResultAttempts >= 4) {
                const errorBlock = this.#genErrorPage(result.hidden === 0 ? 'Many requests returned an empty response, or all their elements were hidden by filters.' : 'Many requests had all elements hidden by filters.');
                element.appendChild(errorBlock);
                return;
            }

            layout.addItems(items, firstDraw);

            if (cursor) {
                const pageNavigation = this.#pageNavigation;
                const loadMoreTrigger = insertElement('div', element, { id: 'load-more' });
                loadMoreTrigger.appendChild(Controller.genLoadingIndicator());
                onTargetInViewport(loadMoreTrigger, () => {
                    if (pageNavigation !== this.#pageNavigation) return;
                    const promise = loadMore();
                    if (promise instanceof Promise) promise.finally(() => loadMoreTrigger.remove());
                    else loadMoreTrigger.remove();
                });
            } else {
                const loadNoMore = insertElement('div', element, { id: 'load-no-more' });
                loadNoMore.appendChild(getIcon('ufo'));
                insertElement('span', loadNoMore, undefined, window.languagePack?.text?.end ?? 'End');
                if (hiddenItems) {
                    const hiddenTextBase = labels.hiddenItems ?? 'Some elements were hidden due to the selected filter settings ({count})';
                    const units = labels.units ?? ["element", "elements", "elements"];
                    const text = hiddenTextBase.replace('{count}', `${hiddenItems} ${escapeHtml(units[pluralIndex(hiddenItems)])}`);
                    insertElement('span', loadNoMore, { class: 'darker-text' }, text);
                }

                if (typeof genEndButtons === 'function') {
                    const buttons = genEndButtons();
                    if (buttons && buttons instanceof Element) loadNoMore.appendChild(buttons);
                }
            }
        };

        const getCardPositions = cards => {
            const wh = window.innerHeight;
            const ww = window.innerWidth;
            const checkIsVisible = rect => rect.top < wh && rect.bottom > 0 && rect.left < ww && rect.right > 0;
            cards.forEach(item => {
                if (item.from && !item.from.bounds) {
                    item.from.bounds = item.from.card.getBoundingClientRect();
                    item.from.isVisible = checkIsVisible(item.from.bounds);
                }

                if (item.to && !item.to.bounds) {
                    item.to.bounds = item.to.card.getBoundingClientRect();
                    item.to.isVisible = checkIsVisible(item.to.bounds);
                }
            });
        };

        const animateLayoutChanges = changeCallback => {
            if (!element.textContent) return changeCallback();

            const cards = new Map();
            element.querySelectorAll('.card[data-id]').forEach(card => {
                const id = card.getAttribute('data-id');
                cards.set(id, { from: { card } });
            });
            getCardPositions(cards);

            changeCallback();
            element.querySelectorAll('.card[data-id]').forEach(card => {
                const id = card.getAttribute('data-id');
                if (!cards.has(id)) cards.set(id, { to: { card } });
                else {
                    const item = cards.get(id);
                    item.to = { card };
                    item.animation = 'shift';
                }
            });

            // Skip if nothing to shift
            let hasShift = false;
            for (const item of cards.values()) {
                if (item.animation) {
                    hasShift = true;
                    break;
                }
            }
            if (!hasShift) return;

            element.classList.remove('cards-loading');
            cards.forEach(item => {
                if (!item.from?.isVisible || item.to) return;
                element.appendChild(item.from.card);
                item.animation = 'remove';
            });
            getCardPositions(cards);

            const animations = [];
            cards.forEach(item => {
                if (item.animation === 'shift') {
                    if (!item.to?.isVisible && !item.from?.isVisible) return;
                    const bn = item.to.bounds;
                    const bo = item.from.bounds;
                    if (bn.left === bo.left && bn.top === bo.top) return; // same position
                    animations.push({
                        element: item.to.card,
                        keyframes: {
                            transform: [`translate(${bo.left - bn.left}px, ${bo.top - bn.top}px)`, 'translate(0px, 0px)']
                        }
                    });
                } else if (item.animation === 'remove') {
                    if (!item.from?.isVisible) return;
                    animations.push({
                        element: item.from.card,
                        keyframes: {
                            transform: ['scale(1)', 'scale(0)'],
                            opacity: [1, 0]
                        },
                        removeAfter: true
                    });
                } else if (item.to?.isVisible) {
                    animations.push({
                        element: item.to.card,
                        keyframes: {
                            transform: ['scale(0)', 'scale(1)'],
                            opacity: [0, 1]
                        }
                    });
                }
            });

            const easing = 'cubic-bezier(0.33, 1, 0.68, 1)', duration = 300, fill = 'forwards';
            element.classList.add('cards-animating');
            return Promise.allSettled(animations.map(({ element, keyframes }) => animateElement(element, { keyframes, easing, duration, fill })))
            .then(() => {
                element.classList.remove('cards-animating');
                animations.forEach(item => item.removeAfter ? item.element.remove() : null);
            });
        };

        let reloadAttempts = 0;

        const reload = () => {
            cursor = undefined;
            hiddenItems = 0;

            // Pause all videos
            element.querySelectorAll('video').forEach(video => video.pause());

            const result = loadItems();
            if (!(result instanceof Promise)) {
                reloadAttempts = 0;
                cursor = result.cursor;

                promise = animateLayoutChanges(() => {
                    layout.clear();
                    insertItems(result.items);
                });
                return promise;
            }

            const parent = element.parentElement;
            parent?.classList.add('cards-loading');
            element.setAttribute('inert', '');
            element.classList.remove('error');
            const pageNavigation = this.#pageNavigation;

            document.getElementById('page-loading-bar')?.remove();
            insertElement('div', document.body, { id: 'page-loading-bar' });

            promise = result.then(result => {
                if (pageNavigation !== this.#pageNavigation) return;
                reloadAttempts = 0;
                cursor = result.cursor;

                promise = animateLayoutChanges(() => {
                    layout.clear();
                    insertItems(result.items);
                });
                parent?.classList.remove('cards-loading'); // Remove loading class immediately after animation starts
                return promise;
            }).catch(error => {
                if (pageNavigation !== this.#pageNavigation) return;
                console.error(error);
                console.error('Failed to fetch items:', error?.message ?? error);
                layout.clear();
                element.textContent = '';
                element.style.height = '';
                element.classList.add('error');

                const is429 = error.cause?.status === 429;
                const error_detail = error.cause?.detail || '';
                const errorBlock = this.#genErrorPage(is429 ? `Error 429: Rate limit.${error_detail ? ` ${error_detail}` : ''}` : error?.message ?? 'Error');
                element.appendChild(errorBlock);

                // Retry attempts
                const retryAfter = Math.min(error.cause?.retry_after || 0, 360) * 1000;
                const reloadAttempt = () => {
                    if (pageNavigation !== this.#pageNavigation) return;
                    reloadAttempts++;
                    reload();
                };

                scheduleRetry({
                    attempt: reloadAttempts,
                    retryAfter,
                    errorBlock,
                    callback: reloadAttempt
                });

                return;
            }).finally(() => {
                if (pageNavigation !== this.#pageNavigation) return;
                document.getElementById('page-loading-bar')?.remove();
                parent?.classList.remove('cards-loading');
                element.removeAttribute('inert');
            });
        };

        firstDraw = true;
        reload();
        firstDraw = false;

        return { element, promise, reload, layout };
    }

    static #buildImagesQuery(rawParams = {}) {
        const modelVersionId = rawParams.modelVersionId || rawParams.modelversion || undefined;
        const collectionId = rawParams.collectionId || rawParams.collection || undefined;
        const userId = rawParams.userId || undefined;
        const username = rawParams.username || rawParams.user || undefined;
        const postId = rawParams.postId || rawParams.post || undefined;

        const isSpecific = Boolean(modelVersionId || collectionId || userId || username || postId);
        const forcedType = isSpecific ? [] : null;
        const forcedPeriod = (collectionId || postId) ? 'AllTime' : null;
        const sort = rawParams.sort && this.#listFilters.sortImages.includes(rawParams.sort) ? rawParams.sort : 'Most Reactions';
        const period = forcedPeriod || (this.#listFilters.periodOptions.includes(rawParams.period) ? rawParams.period : 'Month');
        const rawBaseModels = isSpecific ? [] : rawParams.baseModels?.split(',').filter(base => this.#models.options.includes(base)) || [];
        const baseModels = isSpecific ? [] : rawBaseModels.length ? rawBaseModels : [];
        const rawTypes = forcedType ? [] : rawParams.types?.split(',').filter(type => this.#listFilters.imagesTypeOptions.includes(type)) || [];
        const types = forcedType || (rawTypes.length ? rawTypes : []);

        return {
            limit: CONFIG.perRequestLimits.images,
            withMeta: true,
            withTags: true,
            sort,
            period,
            browsingLevel: SETTINGS.browsingLevel,
            types,
            baseModels,
            modelVersionId,
            collectionId,
            userId,
            username,
            postId
        };
    }

    static #genImages(options) {
        const { modelVersionId, collectionId, postId, userId, username, opCreator = null, state: navigationState = copyThis(this.#state) } = options;
        const isSpecific = Boolean(modelVersionId || collectionId || userId || username || postId);
        const forcedSkipResourcesCheck = Boolean(modelVersionId);
        const navCache = this.#cache.history.get(navigationState.id) ?? {};
        const key = `images`;
        if (!navCache[key]) navCache[key] = {};
        const cache = navCache[key];
        if (!this.#state[key]) this.#state[key] = {};
        const state = this.#state[key];

        let query;
        let groupingByPost = SETTINGS.groupImagesByPost && !postId;
        let imagesMetaById = new Map(), postsById = new Map(), hiddenImages = 0;

        const fragment = new DocumentFragment();

        const filterKeys = [ 'baseModels', 'types', 'sort', 'period' ];
        const startFiltersValues = {};
        for (const key of filterKeys) startFiltersValues[key] = options[key];
        if (!isSpecific && !options.period) startFiltersValues.period = 'Day'; // If no specific source (model version, post, etc.) is available or specified, set the default value to "Day"
        const filter = this.#genImagesListFilters((key, newValue) => {
            if (filterKeys.includes(key)) {
                options[key] = newValue;
                this.#setURLFilter(key, newValue);
            } else savePageSettings();
            this.#pageNavigation = Date.now();
            infinityScroll.reload();
        },
        startFiltersValues,
        {
            baseModels: !isSpecific,
            hideImagesWithoutResources: !forcedSkipResourcesCheck,
            types: !isSpecific,
            groupImagesByPost: !postId,
            period: !(collectionId || postId)
        });
        const filtersObject = filter.filtersObject;
        for (const key of filterKeys) {
            if (typeof options[key] === 'string' && options[key].includes(',')) continue; // do not change the content if it is a list
            options[key] = filtersObject[key];
        }
        fragment.appendChild(filter.element);

        const listWrap = createElement('div', { id: 'images-list'});

        const layoutConfig = {
            id: 'images',
            state: navigationState[`virtualScrollState-images`] ?? null,
            gap: CONFIG.appearance.imageCard.gap,
            itemWidth: CONFIG.appearance.imageCard.width,
            progressiveGenerator: this.#genImageCardProgressive,
            getResizedOptions: () => ({
                gap: CONFIG.appearance.imageCard.gap,
                itemWidth: CONFIG.appearance.imageCard.width
            }),
            passive: true,
            onElementRemove: this.#onCardRemoved.bind(this)
        };

        const onPointerDown = id => {
            if (!SETTINGS.assumeListSameAsImage || EXTENSION_INSTALLED) return;
            if (!imagesMetaById.has(id)) return;
            const imageMeta = imagesMetaById.get(id);
            const postInfo = imageMeta.postId ? postsById.get(imageMeta.postId) : null;
            this.#cache.images.set(`${id}`, imageMeta);
            if (postInfo) this.#cache.posts.set(`${imageMeta.postId}`, postInfo);
        };

        const loadItems = ({ cursor = undefined } = {}) => {
            if (cursor === undefined) {
                query = this.#buildImagesQuery(options);
                groupingByPost = SETTINGS.groupImagesByPost && !postId;
                state.filter = JSON.stringify(query);

                imagesMetaById = new Map();
                postsById = new Map();
                hiddenImages = 0;

                if (cache.filter === state.filter && cache.items?.length) {
                    this.#log('Loading images (nav cache)');

                    return {
                        items: cache.items,
                        cursor: cache.nextCursor ?? null
                    };
                } else {
                    cache.items = [];
                    cache.nextCursor = null;
                    cache.filter = null;
                }
            } else query.cursor = cursor;

            const apiPromise = this.#preClickResults[JSON.stringify(query)] ?? this.api.fetchImages(query);
            return apiPromise.then(data => {
                cursor = data.metadata?.nextCursor ?? null;

                // 1. Delete the large comfy field (I don't break it down into additional meta information in the script),
                //    and if you need to copy it, it's often in the image and can be dragged onto comfy.
                // 2. validate image size if possible
                data.items.forEach(img => {
                    const meta = img.meta?.meta ?? img.meta;
                    if (!meta) return;

                    // 1
                    if (meta.comfy) meta.comfy = true;

                    // 2
                    if (!img.width) img.width = meta.width ?? meta.aspectRatio?.width ?? null;
                    if (!img.height) img.height = meta.height ?? meta.aspectRatio?.height ?? null;
                });

                cache.nextCursor = cursor;
                cache.filter = state.filter;
                cache.items = cache.items?.concat(data.items) ?? data.items;

                return { cursor, items: data.items };
            });
        };
        const prepareItems = images => {
            this.#log('Loaded images:', images);

            const countHidden = { noMeta: 0, noPositivePrompt: 0, noNegativePrompt: 0, noResources: 0, badTags: 0, badUsers: 0, noTagIds: 0, _badTags: [] };
            const hiddenBefore = hiddenImages;
            const countAll = images.length;

            if (SETTINGS.hideImagesWithoutPositivePrompt || SETTINGS.hideImagesWithoutNegativePrompt || SETTINGS.hideImagesWithoutResources) {
                images = images.filter(image => {
                    // For some reason the API started returning meta.meta...
                    const meta = image.meta?.meta && Object.keys(image.meta).length < 4 ? image.meta?.meta : image.meta;
                    if (!meta) {
                        countHidden.noMeta++;
                        return false;
                    }

                    if (
                        SETTINGS.hideImagesWithoutPositivePrompt
                        && (!meta.prompt || meta.prompt.length < CONFIG.filters.minPromptLength)
                    ) {
                        countHidden.noPositivePrompt++;
                        return false;
                    }

                    if (
                        SETTINGS.hideImagesWithoutNegativePrompt
                        && (!meta.negativePrompt || meta.negativePrompt.length < CONFIG.filters.minPromptLength)
                    ) {
                        countHidden.noNegativePrompt++;
                        return false;
                    }

                    if (
                        SETTINGS.hideImagesWithoutResources
                        && !forcedSkipResourcesCheck
                        && !(meta.civitaiResources?.length || meta.resources?.length || meta.additionalResources?.length || (meta.hashes && Object.keys(meta.hashes).length) || meta['Model hash'])
                        && !this.#parseMeta(meta).resources.length
                    ) {
                        countHidden.noResources++;
                        return false;
                    }

                    return true;
                });
            }

            if (SETTINGS.hideWithoutTagIds) {
                const countBefore = images.length;
                images = images.filter(image => image.tagIds?.length);
                if (images.length !== countBefore) countHidden.noTagIds = countBefore - images.length;
            }

            if (SETTINGS.blackListUserIds.length) {
                const userBlacklist = new Set(SETTINGS.blackListUserIds);
                const countBefore = images.length;
                images = images.filter(image => image && !userBlacklist.has(image.userId));
                if (images.length !== countBefore) countHidden.badUsers = countBefore - images.length;
            }

            const imageFilters = this.#getActiveFilters('images');
            if (imageFilters.length > 0) {
                const countBefore = images.length;
                images = this.#filterImages(images, { filters: imageFilters });
                if (countBefore !== images.length) countHidden.badTags = countBefore - images.length;
            }

            if (images.length < countAll) {
                hiddenImages += countAll - images.length;
                const hiddenCountMessages = [];
                if (countHidden.noMeta) hiddenCountMessages.push(`${countHidden.noMeta} without meta`);
                if (countHidden.noPositivePrompt) hiddenCountMessages.push(`${countHidden.noPositivePrompt} without positive prompt`);
                if (countHidden.noNegativePrompt) hiddenCountMessages.push(`${countHidden.noNegativePrompt} without negative prompt`);
                if (countHidden.noResources) hiddenCountMessages.push(`${countHidden.noResources} without used resources`);
                if (countHidden.noTagIds) hiddenCountMessages.push(`${countHidden.noTagIds} without tags`);
                if (countHidden.badTags) hiddenCountMessages.push(`${countHidden.badTags} with blacklist tags`);
                if (countHidden.badUsers) hiddenCountMessages.push(`${countHidden.badUsers} with blacklist users`);
                this.#log(`Hidden ${hiddenImages - hiddenBefore} image(s):\n  ${hiddenCountMessages.join('\n  ')}`);
            }

            const usedPosts = new Set();
            const skipSort = new Set();
            const items = [];
            for (const image of images) {
                if (imagesMetaById.has(image.id)) continue;
                imagesMetaById.set(image.id, image);

                // Mark user as model uploader
                if (opCreator && image.username === opCreator) image.usergroup = 'OP';

                let isPostNew = false;
                if (!postsById.has(image.postId)) {
                    postsById.set(image.postId, new Set());
                    isPostNew = true;
                }
                postsById.get(image.postId).add(image);

                if (groupingByPost) {
                    if (usedPosts.has(image.postId)) continue;
                    usedPosts.add(image.postId);
                    if (!isPostNew) skipSort.add(image.postId);
                }

                const aspectRatio = this.#round(image.width / image.height);
                if (groupingByPost) items.push({ id: image.postId, aspectRatio, data: postsById.get(image.postId) });
                else items.push({ id: image.id, aspectRatio, data: image });
            }

            // Select most relevant image in each group
            const rateFns = {
                'Most Reactions': img => {
                    const s = img.stats;
                    return s.likeCount + s.dislikeCount + s.cryCount + s.heartCount + s.laughCount;
                },
                'Most Comments': img => img.stats.commentCount,
                'Most Collected': img => img.stats.collectedCount,
                'Newest': img => img.publishedAt,
                'Oldest': img => img.publishedAt,
            };
            const getRate = rateFns[options.sort] || (() => 0);
            const compareRate = options.sort === 'Oldest' ? (a, b) => a < b : (a, b) => a > b;
            items.forEach(item => {
                if (!(item.data instanceof Set) || item.data.size <= 1) return;

                if (!SETTINGS.sortImagesInPost || skipSort.has(item.id)) {
                    // Recalculate the aspect ratio to the current one (the first image, instead of the last one added)
                    const image = item.data.values().next().value;
                    item.aspectRatio = this.#round(image.width / image.height);
                    return;
                }

                const arr = [...item.data];
                let best = null;
                let bestRate;

                for (const img of arr) {
                    const rate = getRate(img);
                    if (best === null || compareRate(rate, bestRate)) {
                        best = img;
                        bestRate = rate;
                    }
                }

                item.data = new Set([best, ...arr.filter(img => img !== best)]);
                item.aspectRatio = this.#round(best.width / best.height);
            });

            return { items, hidden: hiddenImages - hiddenBefore };
        };

        const infinityScroll = this.#genInfinityScroll({
            layoutConfig, onPointerDown, loadItems, prepareItems,
            labels: {
                hiddenItems: window.languagePack?.text?.hiddenImages ?? 'Some images were hidden due to the selected filter settings ({count})',
                units: window.languagePack?.units?.image ?? ['image', 'images', 'images'],
            }
        });

        listWrap.appendChild(infinityScroll.element);

        this.#addVirtualScroll(infinityScroll.layout);

        if (infinityScroll.promise instanceof Promise) {
            const firstLoadingPlaceholder = insertElement('div', fragment, { id: 'load-more', style: 'position: absolute; width: 100%;' });
            firstLoadingPlaceholder.appendChild(Controller.genLoadingIndicator());
            infinityScroll.promise.finally(() => firstLoadingPlaceholder.remove());
        }

        fragment.appendChild(listWrap);

        return { element: fragment, promise: infinityScroll.promise };
    }

    static #filterImages(images, options) {
        if (!options) options = { results: false, filters: null, compiledFilters: null };

        let filters = options.filters;
        if (!filters) filters = this.#getActiveFilters('images');

        if (filters.length === 0) return images;

        return filterItems(images, filters, { compiledRules: options.compiledFilters || null });
    }

    static #genStats(stats, hideEmpty = false) {
        const badges = createElement('div', { class: 'badges' });
        const langUnits = window.languagePack?.units ?? [];

        for (const { icon, iconString, value = 0, unit } of stats) {
            if (hideEmpty && !value) continue;

            const text = iconString ? `${iconString} ${value > 999 ? formatNumber(value) : value}` : value > 999 ? formatNumber(value) : value;
            const lilpipeValue = value > 999 ? formatNumberIntl(value) : escapeHtml(value);
            const units = unit ? langUnits[unit] : null;
            const lilpipeText = units ? `${lilpipeValue} ${escapeHtml(langUnits[unit][pluralIndex(value)])}` : lilpipeValue;

            const badge = createElement('div', { 'lilpipe-text': lilpipeText }, text);

            let className = 'badge';
            if (!value) {
                badge.setAttribute('inert', '');
                className += ' badge-empty';
            }
            if (icon) badge.prepend(getIcon(icon));
            else className += ' badge-textonly';
            badge.className = className;

            badges.appendChild(badge);
        }

        return badges;
    }

    static #genFakeVirtualScroll(id, container, content) {
        const writeBounds = (element, bounds) => {
            element.style.width = `${bounds.width}px`;
            element.style.height = `${bounds.height}px`;
            element.style.containIntrinsicSize = `${bounds.width}px ${bounds.height}px`;
        };
        const readScroll = e => e;
        const onScroll = e => e;
        const readResize = (e = {}) => {
            e.items = Array.from(container.children).map(element => ({ element, bounds: element.getBoundingClientRect() }));
            // e.items = VirtualList.getItems(container).map(element => ({ element, bounds: element.getBoundingClientRect() })); // Laggy on large articles (huge hit-test)
            return e;
        };
        const onResize = (e = {}) => {
            if (!e.items) readResize(e);
            e.items.forEach(item => {
                const { element, bounds } = item;
                writeBounds(element, bounds);
                element.classList.add('description-xl-item');
            });
        };
        const destroy = () => null;
        const getCallbacks = () => ({ readScroll, readResize, onScroll, onResize });

        const measureLoadedImage = img => {
            const element = img.closest('.description-xl-item');
            if (!element) return;
            element.classList.remove('description-xl-item');
            element.style.width = '';
            element.style.height = '';
            element.style.containIntrinsicSize = '';
            const bounds = element.getBoundingClientRect();
            writeBounds(element, bounds);
            element.classList.add('description-xl-item');
        };

        if (content && container !== content) container.appendChild(content);
        container.classList.add('description-xl');

        requestAnimationFrame(() => {
            onResize();
            container.querySelectorAll('img')
            .forEach(img =>
                whenImageSettles(img)
                .then(() => measureLoadedImage(img))
            );
        });

        return { id, destroy, getCallbacks };
    }

    static #analyzeModelDescriptionString(description) {
        const rules = [
            {
                skip: !description.includes('<p>@') && !description.includes('<code>@'),
                regex: /<(?:p|code)>(@\w+{[\s\S]*?})<\/(?:p|code)>/gim,
                replacement: (_, block) => {
                const flat = block
                    .replace(/\s*\n\s*/g, ' ') // Remove \n
                    .trim();

                try {
                    return bibtexToHtml(flat);
                } catch (e) {
                    console.warn('BibTeX parsing error:', e);
                    return block; // Return original, if error
                }
            }}
        ];

        return rules.reduce((acc, { skip, regex, replacement }) => !skip ? acc.replace(regex, replacement) : acc, description);
    }

    static #analyzeModelDescription(description, cache, modelVersion = null) {
        const cacheDescriptionImages = cache?.descriptionImages ?? new Map();
        const regexNotSpace = /\S/;

        // Remove garbage (empty elements, duplicates and all unnecessary things)
        description.querySelectorAll('p, h3, hr + hr').forEach(el => {
            if (!el.firstElementChild && (!el.firstChild || !regexNotSpace.test(el.textContent))) el.remove();
        });

        // Handle homemade separators and unformatted inline prompt text inside paragraph elements
        const HR_RE = /^[\-=_*+]{3,}$/;
        const POS_PROMPT_RE = /^(?:positive\s+)?prompts?:\s*(.+)$/i;
        const NEG_PROMPT_RE = /^negative\s+prompts?:\s*(.+)$/i;
        description.querySelectorAll('p').forEach(p => {
            const text = p.textContent.trim();
            if (text.length < 3) return;

            const char0 = text[0];

            // custom hr separators
            if (char0 === '-' || char0 === '=' || char0 === '_' || char0 === '*' || char0 === '+') {
                if (HR_RE.test(text)) {
                    p.replaceWith(createElement('hr'));
                }
                return;
            }

            // inline prompts (positive)
            if (char0 === 'p' || char0 === 'P') {
                const posMatch = text.match(POS_PROMPT_RE);
                if (posMatch) {
                    const titleP = createElement('p', undefined, 'Positive Prompt');
                    const pre = createElement('pre');
                    insertElement('code', pre, undefined, posMatch[1].trim());
                    p.replaceWith(titleP, pre);
                }
                return;
            }

            // inline prompts (negative)
            if (char0 === 'n' || char0 === 'N') {
                const negMatch = text.match(NEG_PROMPT_RE);
                if (negMatch) {
                    const titleP = createElement('p', undefined, 'Negative Prompt');
                    const pre = createElement('pre');
                    insertElement('code', pre, undefined, negMatch[1].trim());
                    p.replaceWith(titleP, pre);
                }
                return;
            }
        });

        if (!description.firstElementChild) {
            const text = description.textContent;
            description.textContent = '';
            if (text) insertElement('p', description, undefined, text);
            return;
        }

        // Remove extra nesting (paragraph in the list item is extra)
        description.querySelectorAll('li>p:only-child,td>p:only-child,th>p:only-child').forEach(p => {
            unwrapElement(p);
        });

        const headers = description.querySelectorAll('h1, h2, h3');

        // The entire header wrapped in <strong/u/em/b/i> makes no sense
        headers.forEach(header => {
            if (!header.firstElementChild) return;

            const hText = header.textContent.trim();
            if (!hText) return;

            header.querySelectorAll('strong, u, em, b, i').forEach(el => {
                if (el.textContent.trim() === hText) unwrapElement(el);
            });
        });

        // Mentions
        description.querySelectorAll('span[data-type="mention"]').forEach(el => {
            el.className = 'mention';
            const label = el.getAttribute('data-label');
            if (!el.textContent && label) el.textContent = `@${label}`;
            el.removeAttribute('data-label');
            el.removeAttribute('data-type');
        });

        // Stickers
        description.querySelectorAll('span[data-type="sticker"]').forEach(el => {
            el.className = 'sticker sticker-placeholder';
            const label = el.getAttribute('data-label');
            if (!el.textContent) el.textContent = `:${label}:`;
            el.removeAttribute('data-label');
            el.removeAttribute('data-type');
            if (label) el.setAttribute('lilpipe-text', label);
        });

        // Remove headings if most of the description consists of them
        // or Expand spam headings into a normal paragraph (contains line breaks or is too long)
        if (headers.length / description.children.length >= .65) {
            headers.forEach(header => {
                const p = document.createElement('p');
                p.append(...header.childNodes);
                header.replaceWith(p);
            });
        } else {
            headers.forEach(header => {
                if (header.textContent.length > 60 && header.querySelector('br')) {
                    const p = document.createElement('p');
                    p.append(...header.childNodes);
                    header.replaceWith(p);
                }
            });
        }

        // Remove bad styles (font family, font size)
        // Reduce unnecessary nesting and extra styles from empty (space-only) spans
        description.querySelectorAll('span').forEach(span => {
            if (!regexNotSpace.test(span.textContent)) {
                const rawText = span.textContent;
                let rootToDelete = span;

                while (
                    rootToDelete.parentElement &&
                    rootToDelete.parentElement !== description &&
                    rootToDelete.parentElement.childNodes.length === 1
                ) {
                    rootToDelete = rootToDelete.parentElement;
                }

                rootToDelete.replaceWith(document.createTextNode(rawText));
                return;
            }

            const style = span.getAttribute('style');
            if (style && style.includes('font')) {
                const s = span.style;
                s.removeProperty('font-size');
                s.removeProperty('font-family');
                s.removeProperty('font-weight');
                if (!s.length) span.removeAttribute('style');
            }
        });

        // useless wrappers
        description.querySelectorAll('span, strong, b, i, em, u, small, mark, sub, sup').forEach(el => {
            if (!regexNotSpace.test(el.textContent)) {
                if (el.firstChild) unwrapElement(el);
                else el.remove();
            }
        });

        // Add loading lazy, decoding async, srcset and remove unnecessary wrappers
        const regexUrlWidth = /width=(\d+)/;
        const INLINE_WRAPPERS = new Set([ 'SPAN', 'STRONG', 'B', 'I', 'EM', 'U', 'SMALL', 'MARK', 'SUB', 'SUP' ]);
        const IMAGE_HEIGHT_SMALL_LINK = 48;
        description.querySelectorAll('img').forEach(img => {
            // Remove unnecessary wrappers from images
            let current = img;
            while (true) {
                const parent = current.parentElement;
                if (!parent || parent === description) break;
                if (!INLINE_WRAPPERS.has(parent.tagName)) break;
                if (parent.children.length !== 1) break;
                parent.replaceWith(current);
            }

            let src = img.getAttribute('src') || '';
            img.removeAttribute('src');
            img.setAttribute('decoding', 'async');

            let url = toURL(src), srcset = null;

            if (url && url.origin === CONFIG.images_url) {
                const isOriginal = src.includes('original=true');
                const regexReplace = isOriginal ? 'original=true' : regexUrlWidth;
                // const urlWidth = isOriginal ? 4096 : Number(src.match(regexUrlWidth)?.[1] || 0);
                // const baseWidth = this.#getNearestServerSize(Math.min(CONFIG.appearance.descriptionMaxWidth, urlWidth));
                // const sizes = [2, 3];
                // const srcSetParts = [];

                // sizes.forEach(ratio => {
                //     const targetWidth = baseWidth * ratio;
                //     let currentSrc;

                //     if (targetWidth > 2200) currentSrc = src.replace(regexReplace, 'original=true,optimized=true');
                //     else currentSrc = src.replace(regexReplace, `width=${this.#getNearestServerSize(targetWidth)},optimized=true`);

                //     srcSetParts.push(`${currentSrc} ${ratio}x`);
                // });

                // srcset = isOriginal ? '' : srcSetParts.join(', ');
                // if (urlWidth !== baseWidth) src = src.replace(regexReplace, isOriginal ? 'optimized=true' : `width=${baseWidth},optimized=true`);

                // Otherwise, images may be upscaled using nearest-exact, which looks bad
                src = src.replace(regexReplace, 'optimized=true');
            }

            if (cacheDescriptionImages.has(src)) {
                const item = cacheDescriptionImages.get(src);
                img.style.aspectRatio = this.#round(item.ratio);
                img.style.height = `${item.height}px`;
                img.setAttribute('src', src);
                if (srcset) img.setAttribute('srcset', srcset);
            } else {
                const onload = e => {
                    img.removeEventListener('load', onload);
                    img.removeEventListener('error', onload);

                    // Error
                    if (e.type !== 'load' || !img.naturalHeight) {
                        img.classList.remove('loading');
                        img.classList.add('error');
                        return;
                    }

                    const parentElement = img.parentElement;
                    if (img.naturalHeight <= IMAGE_HEIGHT_SMALL_LINK && parentElement?.tagName === 'A' && parentElement.children.length === 1 && parentElement.classList.contains('only-image')) {
                        parentElement.classList.add('link-image-small');
                    }

                    // Success
                    img.classList.remove('loading');
                    img.style.width = '';
                    img.style.height = '';
                    requestAnimationFrame(() => {
                        const width = img.naturalWidth;
                        const height = img.naturalHeight;
                        const ratio = height ? width / height : 1;
                        const maxWidth = CONFIG.appearance.appWidth_small;
                        const maxHeight = window.innerHeight * .9; // from css 90vh
                        const maxScale = this.#round(Math.min(maxWidth / width, maxHeight / height));
                        const domHeight = Math.min(height * maxScale, maxHeight);
                        const item = {
                            naturalWidth: width,
                            naturalHeight: height,
                            ratio: ratio,
                            height: domHeight
                        };
                        cacheDescriptionImages.set(src, item);
                    });
                };

                img.classList.add('loading');
                img.addEventListener('load', onload, { once: true });
                img.addEventListener('error', onload, { once: true });

                img.setAttribute('data-src', src);
                if (srcset) img.setAttribute('data-srcset', srcset);
                onTargetInViewport(img, () => {
                    const src = img.getAttribute('data-src');
                    const srcset = img.getAttribute('data-srcset');

                    img.setAttribute('src', src);
                    img.removeAttribute('data-src');
                    if (srcset) {
                        img.setAttribute('srcset', srcset);
                        img.removeAttribute('data-srcset');
                    }
                });
            }

        });

        const findFirstNonEmptyTextNode = root => {
            let node = root.firstChild;
            while (node) {
                if (node.nodeType === 3) { // Node.TEXT_NODE
                    if (regexNotSpace.test(node.nodeValue)) return node;
                } else if (node.nodeType === 1) { // Node.ELEMENT_NODE
                    const nested = findFirstNonEmptyTextNode(node);
                    if (nested) return nested;
                }
                node = node.nextSibling;
            }
            return null;
        };
        const setLinkPreview = a => {
            a.classList.add('link-hover-preview', 'link-with-favicon', 'favicon-civitai');
            a.setAttribute('data-link-preview', '');
        };
        const linkEdgeRegexStart = /^(\s+)([\s\S]*)$/;
        const linkEdgeRegexEnd = /^([\s\S]*?)(\s+)$/;
        const cleanLinkEdge = (a, isStart) => {
            while (true) {
                let target = isStart ? a.firstChild : a.lastChild;
                if (!target) break;

                // <br>
                if (target.nodeName === 'BR') {
                    isStart ? a.before(target) : a.after(target);
                    continue;
                }

                // text
                if (target.nodeType === 3) { // Node.TEXT_NODE
                    const text = target.nodeValue;
                    const match = isStart ? text.match(linkEdgeRegexStart) : text.match(linkEdgeRegexEnd);

                    if (!match) break;

                    const spaceContent = isStart ? match[1] : match[2];
                    const remainContent = isStart ? match[2] : match[1];

                    if (!remainContent) {
                        isStart ? a.before(target) : a.after(target);
                    } else {
                        target.nodeValue = remainContent;
                        const spaceNode = document.createTextNode(spaceContent);
                        isStart ? a.before(spaceNode) : a.after(spaceNode);
                    }
                    continue;
                }

                // deep check
                if (target.nodeType === 1) { // Node.ELEMENT_NODE
                    if (target.nodeName === 'IMG') break;

                    if (!target.hasChildNodes()) {
                        target.remove();
                        continue;
                    }

                    const subTarget = isStart ? target.firstChild : target.lastChild;
                    a.insertBefore(subTarget, isStart ? target : target.nextSibling);
                    continue;
                }

                break;
            }
        };
        const fixLinkSpacing = a => {
            if (!a.parentNode) return;
            cleanLinkEdge(a, true);  // clean start
            cleanLinkEdge(a, false); // clean end
        };

        // Add _blank and noopener to all links
        description.querySelectorAll('a').forEach(a => {
            const href = a.getAttribute('href');
            const rel = (a.getAttribute('rel') || '').split(' ');
            if (!rel.includes('noopener')) rel.push('noopener');
            a.setAttribute('rel', rel.join(' ').trim());
            a.setAttribute('target', '_blank');
            fixLinkSpacing(a);

            a.classList.add('external-link');

            // Add link preview and check url syntax
            const url = href.startsWith('/') ? toURL(href, CONFIG.civitai_url) : toURL(href);
            if (!url) {
                a.classList.add('link-broken');
                if (a.textContent) a.textContent = a.textContent; // Remove formatting inside (there may be span with text color)
                return;
            }

            if (CONFIG.civitai_origins.has(url.origin)) {
                if (href.startsWith('/')) a.setAttribute('href', url.toString());
                const { params } = this.parseCivUrl(url);
                if (params.imageId || params.postId || params.modelId || params.articleId || params.collectionId) setLinkPreview(a);
            } else if (url.protocol !== 'https:') {
                a.classList.add('link-warning');
                if (a.textContent) a.textContent = a.textContent; // Remove formatting inside (there may be span with text color)
            }

            // Mark that there is only 1 img inside
            if (a.children.length === 1 && a.children[0].tagName === 'IMG') a.classList.add('only-image');
        });

        // Remove underscores that are too large (they don't make sense if they're on multiple lines)
        description.querySelectorAll('u').forEach(u => {
            if (u.textContent.length >= 40) unwrapElement(u);
        });

        // Try to fix the incorrect formatting of the code block
        // Disabled: Sometimes some of these "blocks" are just <span> with a background... and such blocks will be skipped, which looks weirder than the bad formatting
        // description.querySelectorAll('p > code:only-child').forEach(code => {
        //     const p = code.parentElement;
        //     const pre = createElement('pre');
        //     pre.appendChild(code);
        //     p.replaceWith(pre);
        // });

        // Prompts

        const promptTitles = [
            {
                exact: [ 'positive prompt', 'positive:' ],
                startsWith: [ '+prompt', '+ prompt', 'positive prompt' ],
                endsWith: [ 'positive prompt' ],
                type: 'positive'
            },
            {
                exact: [ 'negative prompt', 'negative:', 'nprompt:', 'n prompt:' ],
                startsWith: [ '-prompt', '- prompt', 'negative prompt' ],
                endsWith: [ 'negative prompt' ],
                type: 'negative'
            }
        ];

        // If something that matches exactly isn't followed by <pre>, it's probably just bad formatting
        // Disabled: Sometimes there are multiple items below, so changing just one looks weird
        // description.querySelectorAll('p').forEach(p => {
        //     if (!p.nextSibling || p.nextSibling?.tagName !== 'P') return;
        //     const text = p.textContent.trim().toLowerCase();

        //     const type = promptTitles.find(r => r.exact.includes(text))?.type;
        //     if (!type) return;

        //     const pre = createElement('pre');
        //     insertElement('code', pre, { class: `prompt prompt-${type}` }, p.nextSibling.textContent);
        //     p.nextSibling.replaceWith(pre);
        // });

        description.querySelectorAll('pre').forEach(pre => {
            let headerCandidate = pre.previousElementSibling;

            while (headerCandidate && headerCandidate.tagName.toLowerCase() === 'pre') {
                headerCandidate = headerCandidate.previousElementSibling;
            }

            if (!headerCandidate) {
                if (!pre.textContent.trim()) pre.remove();
                return;
            }

            const text = headerCandidate.textContent.trim().toLowerCase();
            const code = pre.querySelector('code');
            if (!code) return;

            const type = promptTitles.find(r => r.exact.includes(text) || r.startsWith.some(t => text.startsWith(t)) || r.endsWith.some(t => text.endsWith(t)))?.type;
            if (type) code.classList.add('prompt', `prompt-${type}`);
            else if (!pre.textContent.trim()) pre.remove();
        });

        // If a block of code has a lot of commas, it's probably a prompt block
        description.querySelectorAll('code:not(.prompt)').forEach(code => {
            const text = code.textContent;
            const count = calcCharsInString(text, ',', 4);
            if (count > 3) code.classList.add('prompt');
            else if (text.indexOf('\n') !== -1) {
                code.classList.add('code-block');
                return;
            }
        });

        if (!SETTINGS.disablePromptFormatting) {
            const baseModel = modelVersion?.baseModel || '';
            description.querySelectorAll('code.prompt').forEach(code => this.#analyzePromptCode(code, baseModel));
        }

        description.normalize();
    }

    static #analyzePromptCode(codeElement, baseModel = '') {
        if (!codeElement) return;

        ImageGenerationPromptAnalyzer.analyze(codeElement, baseModel.toLowerCase());
    }

    static #analyzeTextColors(element, options) {
        const cache = new Map();

        // Target APCA contrast thresholds & modifiers
        const TARGET_LC = 75;
        const TARGET_LC_MIN = 50;
        const TARGET_LC_HEADERS = { H1: 60, H2: 65, H3: 70 };
        const TAG_MODIFIERS = { STRONG: -5, B: -5, EM: 10, I: 10 };

        const { color, backgroundColor } = options;

        // Ensure background & fallback text colors are converted to RGBA
        const rootBgRGB = Color.convert(backgroundColor, 'rgba', true);
        const rootFgRGB = color ? Color.convert(color, 'rgba', true) : null;

        if (!rootBgRGB) return;

        // Helper for blending semi-transparent colors
        const blend = (fg, bg, alpha) => {
            const fgLab = Color.rgbToOklab(fg);
            const bgLab = Color.rgbToOklab(bg);

            const blendedLab = {
                l: fgLab.l * alpha + bgLab.l * (1 - alpha),
                a: fgLab.a * alpha + bgLab.a * (1 - alpha),
                b: fgLab.b * alpha + bgLab.b * (1 - alpha)
            };

            return Color.oklabToRgb(blendedLab);
        };

        // Resolve background color taking nested parent backgrounds into account
        const getInheritedBg = (el) => {
            let current = el;
            let currentBg = rootBgRGB;
            const bgStack = [];
            while (current && current !== element) {
                const bg = current.style?.backgroundColor;
                if (bg) {
                    const parsed = Color.convert(bg, 'rgba', true);
                    if (parsed && parsed.a !== 0) bgStack.unshift(parsed);
                }
                current = current.parentElement;
            }
            for (const bg of bgStack) {
                currentBg = bg.a < 1 ? blend(bg, currentBg, bg.a) : bg;
            }
            return currentBg;
        };

        const spans = element.querySelectorAll('span[style*="color"], span[style*="background"]');
        spans.forEach(span => {
            const colorAttr = span.style.color;
            const bgColorAttr = span.style.backgroundColor || '';

            if (!colorAttr && !bgColorAttr) return;

            let fgRgb = colorAttr ? Color.convert(colorAttr, 'rgba', true) : rootFgRGB;
            if (!fgRgb) return;

            const headerEl = span.closest('h1, h2, h3');
            let targetLC = headerEl ? (TARGET_LC_HEADERS[headerEl.tagName] || TARGET_LC) : TARGET_LC;

            const modEl = span.closest('strong, b, em, i') || span.querySelector('strong, b, em, i');
            if (modEl && TAG_MODIFIERS[modEl.tagName] !== undefined) {
                const modifier = TAG_MODIFIERS[modEl.tagName];
                targetLC += (modifier < 0 && headerEl) ? Math.floor(modifier * 0.5) : modifier;
            }

            targetLC = Math.max(targetLC, TARGET_LC_MIN);

            const effectiveBg = getInheritedBg(span);
            const colorKey = `fg:${colorAttr || 'default'}|bg:${effectiveBg.r},${effectiveBg.g},${effectiveBg.b}|lc:${targetLC}`;
            if (cache.has(colorKey)) {
                const cached = cache.get(colorKey);
                if (cached) {
                    if (cached.fg) span.style.color = cached.fg;
                    if (cached.bg) span.style.backgroundColor = cached.bg;
                }
                return;
            }

            const result = Color.adjustContrast(fgRgb, effectiveBg, targetLC);

            if (!result || !result.changed) {
                cache.set(colorKey, null);
                return;
            }

            const fgCss = `rgb(${result.fg.r}, ${result.fg.g}, ${result.fg.b})`;
            const bgCss = result.bg ? `rgb(${result.bg.r}, ${result.bg.g}, ${result.bg.b})` : null;

            cache.set(colorKey, { fg: fgCss, bg: bgCss });

            span.style.color = fgCss;
            if (bgCss) span.style.backgroundColor = bgCss;
        });
    }

    static #genImageGenerationMeta(meta, media = {}) {
        const container = createElement('div', { class: 'generation-info' });

        // Remix of
        if (meta.extra?.remixOfId) {
            const remixContainer = insertElement('a', container, { class: 'meta-remixOfId badge' });

            const inertRemixImage = media => {
                this.#log('Remix of', media);

                if (!media) {
                    // remixContainer.remove();
                    remixContainer.textContent = 'failed to load';
                    return;
                }

                remixContainer.classList.remove('meta-loading');
                remixContainer.setAttribute('href', `#images?image=${media.id}&nsfw=${media.nsfwLevel}`);
                const mediaElement = this.#genMediaElement({ media: media, height: 128, target: 'model-card' });
                remixContainer.appendChild(mediaElement);

                const infoContainer = insertElement('div', remixContainer, { class: 'meta-remixOfId-info' });

                const titleContainer = insertElement('span', infoContainer);
                insertElement('i', titleContainer, undefined, 'Remix of ');

                // Creator
                titleContainer.appendChild(this.#genUserBlock({ id: media.userId, username: media.username }));

                // Stats
                const stats = media.stats;
                const statsList = [
                    { iconString: '👍', value: stats.likeCount, unit: 'like' },
                    { iconString: '👎', value: stats.dislikeCount, unit: 'dislike' },
                    { iconString: '😭', value: stats.cryCount, unit: 'cry' },
                    { iconString: '❤️', value: stats.heartCount, unit: 'heart' },
                    { iconString: '🤣', value: stats.laughCount, unit: 'laugh' },
                    { iconString: '💬', value: stats.commentCount, unit: 'comment' },
                ];

                const statsFragment = this.#genStats(statsList, true);

                // NSFW LEvel
                if (media.nsfwLevel !== 'None') {
                    const nsfwBadge = createElement('div', { class: `image-nsfw-level nsfw-level-${media.nsfwLevel || 'None'} badge separated-right` }, media.nsfwLevel);
                    statsFragment.prepend(nsfwBadge);
                }

                infoContainer.appendChild(statsFragment);
            };
            const loadRemixImage = () => {
                const cachedMedia = this.#cache.images.get(`${meta?.extra?.remixOfId}`);
                if (cachedMedia) {
                    inertRemixImage(cachedMedia);
                    return;
                }

                remixContainer.classList.add('meta-loading');
                this.api.fetchImageMeta(meta?.extra?.remixOfId)
                .then(media => {
                    this.#cache.images.set(`${media.id}`, media);
                    inertRemixImage(media);
                }).catch(() => {
                    const remixError = createElement('span', { class: 'meta-remixOfId error-text', style: 'height: 2em; opacity: .7;' }, ' Remix of non-existent image');
                    remixError.prepend(getIcon('cross'));
                    remixContainer.replaceWith(remixError);
                });
            };

            if (!SETTINGS.disableRemixAutoload) loadRemixImage();
            else {
                const button = insertElement('button', remixContainer);
                button.appendChild(getIcon('file_search'));
                insertElement('span', button, undefined, 'Load Remix info');
                button.addEventListener('click', () => {
                    button.remove();
                    loadRemixImage();
                }, { once: true });
            }
        }

        // Used images
        if (meta.images && Array.isArray(meta.images)) {
            const wrap = insertElement('div', container, { class: 'meta-images' });

            const inertUsedImages = () => {
                meta.images.forEach(item => {
                    const imageWrap = insertElement('div', wrap, { class: 'badge meta-used-image' });
                    if (item.hasErrors) {
                        const icon = insertElement('div', imageWrap, { class: 'meta-media' });
                        icon.appendChild(getIcon('image'));
                        return;
                    }
                    const src = item.url;
                    const aspectRatio = item.width && item.height ? this.#round(item.width / item.height) : 1;
                    const style = `aspect-ratio: ${aspectRatio};`;
                    const img = insertElement('img', imageWrap, { class: 'meta-media', decoding: 'async', priority: 'low', src, style });
                    whenImageSettles(img).then(isOk => {
                        if (isOk) return;
                        item.hasErrors = true;

                        const icon = createElement('div', { class: 'meta-media', style });
                        icon.appendChild(getIcon('image'));
                        img.replaceWith(icon);
                    });
                });
            };

            if (!SETTINGS.disableRemixAutoload) inertUsedImages();
            else {
                const button = insertElement('button', wrap);
                button.appendChild(getIcon('file_search'));
                insertElement('span', button, undefined, 'Load used images');
                button.addEventListener('click', () => {
                    button.remove();
                    inertUsedImages();
                }, { once: true });
            }
        }

        // params
        if (meta.prompt) {
            const code = insertElement('code', container, { class: 'prompt prompt-positive' }, meta.prompt);
            if (!SETTINGS.disablePromptFormatting) this.#analyzePromptCode(code, meta.baseModel || '');
        }
        if (meta.negativePrompt) {
            const code = insertElement('code', container, { class: 'prompt prompt-negative' }, meta.negativePrompt);
            if (!SETTINGS.disablePromptFormatting) this.#analyzePromptCode(code, meta.baseModel || '');
        }

        const otherMetaContainer = insertElement('div', container, { class: 'meta-other' });
        const insertOtherMeta = (key, value) => {
            const item = insertElement('code', otherMetaContainer, { class: 'meta-other-item' }, key ? value !== undefined ? `${key} ` : key : '');
            if (value === undefined) return item;

            insertElement('span', item, { class: 'meta-value' }, value);
            return item;
        };

        const META_RULES = [
            { keys: ['Size'], label: 'Size' },
            { keys: ['seed'], label: 'Seed' },
            { keys: ['steps'], label: 'Steps' },
            { keys: ['cfgScale'], label: 'CFG', format: v => this.#round(+v) },
            { keys: ['sampler'], label: 'Sampler' },
            { keys: ['Schedule type', 'scheduler'], label: 'Scheduler' },
            { keys: ['Shift'], label: 'Shift' },
            { keys: ['clipSkip'], label: 'Clip Skip' },
            { keys: ['RNG'], label: 'RNG' },
            { keys: ['Denoising strength', 'denoise'], label: 'Denoising', format: v => this.#round(+v) },
            // Does this make sense?
            // {
            //     match: key => key.startsWith('Module '),
            //     label: key => key,
            //     group: 'modules'
            // },
            // {
            //     match: key => key.startsWith('Beta schedule'),
            //     label: key => key.replace('Beta schedule ', 'β '),
            //     group: 'scheduler_details'
            // }
        ];

        const renderItem = (label, value, originalValue) => {
            const item = insertOtherMeta(label, value);
            if (originalValue && String(value) !== String(originalValue)) item.setAttribute('lilpipe-text', originalValue);
            return item;
        };

        const usedKeys = new Set();
        META_RULES.forEach(rule => {
            let targetKey = rule.keys ? rule.keys.find(k => meta[k] !== undefined) : null;

            if (targetKey) {
                const val = meta[targetKey];
                const label = rule.label;
                const formatted = rule.format ? rule.format(val) : val;
                if (formatted) renderItem(label, formatted, val);
                usedKeys.add(targetKey);
            } else if (rule.match) {
                Object.keys(meta).forEach(key => {
                    if (rule.match(key) && !usedKeys.has(key)) {
                        // const label = rule.label instanceof Function ? rule.label(key) : rule.label;
                        const label = rule.label;
                        if (meta[key]) renderItem(label, meta[key]);
                        usedKeys.add(key);
                    }
                });
            }
        });

        const renderSpecialBlock = (prefix, label) => {
            const mainKey = Object.keys(meta).find(k => k.indexOf(prefix) === 0 && (k.includes('model') || k.includes('upscaler')));
            if (!mainKey) return;

            const groups = {};
            const relatedKeys = Object.keys(meta).filter(k => k.startsWith(prefix));

            relatedKeys.forEach(k => {
                const cleanK = k.replace(prefix, '').trim();
                // Look for the passage indication: "2nd", "3rd", "4th", etc. at the end or middle of the key
                const passMatch = cleanK.match(/(\d+(st|nd|rd|th))/i);
                const passName = passMatch ? passMatch[0].toLowerCase() : 'main';

                if (!groups[passName]) groups[passName] = { items: [] };

                const finalKey = cleanK.replace(passMatch ? passMatch[0] : '', '').trim() || 'model';
                groups[passName].items.push({ key: finalKey, value: meta[k] });

                if (finalKey === 'model' || finalKey === 'upscaler') groups[passName].mainKey = k;
                if (finalKey === 'upscale') groups[passName].scaleKey = k;
            });

            Object.entries(groups).forEach(([pass, group]) => {
                const items = group.items;
                if (items.length === 0) return '';

                const rows = items.map(item => {
                    let valueString = typeof item.value === 'object' ? JSON.stringify(item.value, null, '  ')  : String(item.value);
                    const valueType = typeof item.value === 'object' ? 'json' : 'string';
                    const valueKey = escapeHtml(item.key);
                    return `<tr><td class="key-${valueKey}">${valueKey}</td><td class="value-${valueType}">${escapeHtml(valueString)}</td></tr>`;
                }).join('');

                const tooltipHtml = `<thead class="tooltip-pass-header"><tr><th colspan="2">${pass} Pass</th></tr></thead><tbody>${rows}</tbody>`;

                const item = renderItem(pass !== 'main' ? `${label} (${pass})` : label, meta[group.mainKey] || 'unknown');

                if (group.scaleKey) insertElement('i', item, undefined, ` x${meta[group.scaleKey]}`);

                if (tooltipHtml) {
                    item.setAttribute('lilpipe-text', `<table class='tooltip-table-only'>${tooltipHtml}</table>`);
                    item.setAttribute('lilpipe-type', 'table-grouped');
                }
            });

            relatedKeys.forEach(k => usedKeys.add(k));
        };

        renderSpecialBlock('Hires', 'Hires');
        renderSpecialBlock('ADetailer', 'ADetailer');

        if (meta.comfy) {
            const item = insertOtherMeta('ComfyUI');
            item.classList.add('badge');
            item.classList.add('badge', 'badge-with-value', 'badge-value-ComfyUI');
            const icon = getIcon('roadmap');
            item.prepend(icon);
        }

        // Resources
        const { resources: rawResources } = this.#parseMeta(meta);
        if (rawResources.length) {
            const resources = rawResources.sort((a, b) => a.type === 'model' ? -1 : 1);

            const metaBaseModel = String(media.baseModel || '')?.toLowerCase() || ''; // ecosystem "SDXL" !== "SDXL 1.0" ... disable for now
            // const metaBaseModel = String(media.baseModel || meta.ecosystem || '')?.toLowerCase() || '';
            const resourcesContainer = insertElement('div', container, { class: 'meta-resources meta-resources-loading' });
            const resourcesTitle = insertElement('h3', resourcesContainer);
            resourcesTitle.appendChild(getIcon('database'));
            insertElement('span', resourcesTitle, undefined, window.languagePack?.text?.resurces_used ?? 'Resources used');

            if (resources.length > 4 && !this.#state.long_description_resources_img) {
                resourcesContainer.classList.add('hide-long-description');
                const showMore = createElement('button', { class: 'show-more' });
                showMore.appendChild(getIcon('arrow_down'));
                resourcesContainer.appendChild(showMore);
                showMore.addEventListener('click', () => {
                    resourcesContainer.classList.remove('hide-long-description');
                    showMore.remove();
                    this.setState({ long_description_resources_img: true });
                }, { once: true });
            }

            const resourcePromises = [];
            const createResourceRowContent = info => {
                const { title, version, href, weight = 1, type, baseModel, air, updatedAt = null, earlyAccessDeadline = null, permanentPaid = false } = info;

                const el = createElement(href ? 'a' : 'div', { class: 'meta-resource' });
                if (href) el.href = href;
                if (air) el.setAttribute('data-air', air);
                const titleElement = insertElement('span', el, { class: 'meta-resource-name link-preview-position' });
                insertElement('span', titleElement, { class: 'model-name' }, SETTINGS.cleanModelNames ? this.#clenaModelName(title) : title);
                titleElement.appendChild(document.createTextNode(' '));
                if(version) insertElement('strong', titleElement, { class: 'model-version-name' }, version);
                if (type?.toLowerCase() === 'lora' && href) { // Checking href to avoid displaying weight on errors
                    const weightRounded = this.#round(weight);
                    const span = insertElement('span', titleElement, { class: 'meta-resource-weight', 'data-weight': weight === 0 ? '=0' : weight > 0 ? '>0' : '<0' }, weightRounded);
                    if (weightRounded !== weight) span.setAttribute('lilpipe-text', escapeHtml(weight));
                }
                const resourceType = insertElement('span', el, { class: 'meta-resource-type' }, type);
                if (baseModel && metaBaseModel && type.toLowerCase() !== 'upscaler' && baseModel.toLowerCase() !== metaBaseModel) resourceType.setAttribute('lilpipe-text', escapeHtml(baseModel));

                if (earlyAccessDeadline) {
                    const badge = insertElement('div', titleElement, { class: 'model-availability badge badge-with-value badge-value-EarlyAccess' }, window.languagePack?.text?.EarlyAccess ?? 'EarlyAccess');
                    const date = earlyAccessDeadline instanceof Date ? earlyAccessDeadline : new Date(earlyAccessDeadline);
                    if (!isNaN(date.getTime())) {
                        const lilpipeText = `<relative-time class="dark-text" datetime="${date.toISOString()}"></relative-time> <br>${date.toLocaleDateString()} <span class="dark-text">${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>`;
                        badge.setAttribute('lilpipe-text', lilpipeText);
                    }
                }
                if (permanentPaid) {
                    insertElement('div', titleElement, { class: 'model-availability badge badge-with-value badge-value-Paid' }, window.languagePack?.text?.Paid ?? 'Paid');
                }

                return el;
            };
            const replaceResourceRow = (info, item, el) => {
                const modelKey = String(item.modelVersionId || item.hash || '').toUpperCase();
                if (!info) {
                    el.classList.add('no-model');
                    el.prepend(getIcon('cross'));
                    // This is to avoid trying to constantly send requests to the 404 model
                    this.#cache.modelVersions.set(modelKey, null);
                    return info;
                }

                // Place in cache BEFORE checking for presence in the list (so that it is always placed in cache even for different keys)
                if (modelKey) this.#cache.modelVersions.set(modelKey, info);

                if (info.id && loadedResources.has(info.id)) {
                    el.remove();
                    return info;
                }
                loadedResources.add(info.id);
                const newEl = createResourceRowContent({
                    title: info.model?.name,
                    version: info.name,
                    air: info.air,
                    baseModel: info.baseModel,
                    type: info.model?.type,
                    weight: item.weight,
                    href: info.modelId && info.name ? `#models?model=${info.modelId}&version=${info.name}` : undefined,
                    earlyAccessDeadline: info.earlyAccessDeadline || info.paidAccess?.endsAt || null,
                    permanentPaid: info.paidAccess?.permanent || info.paidAccess?.terms?.download?.price,
                    updatedAt: info.updatedAt || null,
                });
                newEl.setAttribute('data-link-preview', '');
                el.replaceWith(newEl);
                return info;
            };
            const processResources = items => {
                const itemIdsSet = new Set();
                items = items.filter(item => {
                    if (!item) return false;
                    if (item.id) {
                        if (itemIdsSet.has(item.id)) return false;
                        else itemIdsSet.add(item.id);
                    }
                    return true;
                });
                const trainedWords = new Set();
                const triggerResources = {};
                this.#log('Loaded resources', items);

                items.forEach(item => {
                    const type = item?.model?.type;
                    if (!type || (type !== 'LORA' && type !== 'TextualInversion') || !item?.trainedWords?.length || !item.model.name) return;

                    item.trainedWords.forEach(word => {
                        word = word.indexOf(',') === -1 ? word.trim() : word.replace(/(,)(?!\s)/g, '$1 ').trim(); // This is necessary because the prompt block is formatted in a similar way
                        const splitWords = word.split(',').map(w => w.trim()).filter(Boolean);

                        splitWords.forEach(w => {
                            w = w.toLowerCase();
                            trainedWords.add(w);
                            if (!triggerResources[w]) triggerResources[w] = new Set();
                            triggerResources[w].add(item);
                        });
                    });
                });

                if (!trainedWords.size || SETTINGS.disablePromptFormatting) return;

                const codeBlocks = container.querySelectorAll('code.prompt-positive, code.prompt-negative');

                const sortedWords = Array.from(trainedWords).sort((a, b) => b.length - a.length);

                const addTextNodesFromElement = (el, out) => {
                    Array.from(el.childNodes).forEach(node => {
                        if (node.nodeType === Node.TEXT_NODE) {
                            out.push({ node, parent: el });
                            return;
                        }
                        if (node.classList.contains('weight-container')) addTextNodesFromElement(node, out);
                    });
                };

                const resourceToTooltip = item => `<span class="meta-resource-name"><span class="model-name">${escapeHtml(item.model.name)}</span> <strong class="model-version-name">${escapeHtml(item.name)}</strong></span>`;

                codeBlocks.forEach(code => {
                    const children = [];
                    addTextNodesFromElement(code, children);

                    children.forEach(({ node, parent }) => {
                        const text = node.textContent;
                        if (!text) return;

                        let i = 0;
                        const matches = [];
                        text.split(/(?<!\\)([,\(\)]|\bBREAK\b)/).forEach(tag => {
                            let key = tag.trim();
                            if (key.includes(':')) {
                                const parts = key.split(':');
                                const last = parts.at(-1);
                                if (!isNaN(last) && last.trim() !== '') {
                                    parts.pop();
                                    key = parts.join(':');
                                }
                            }
                            if (sortedWords.includes(key.toLowerCase())) matches.push({ key, index: i + tag.search(/\S|$/) });
                            i += tag.length;
                        });

                        if (matches.length === 0) return;

                        matches.sort((a, b) => a.index - b.index);
                        const fragment = new DocumentFragment();
                        let lastIndex = 0;

                        matches.forEach(({ key, index }) => {
                            if (index > lastIndex) {
                                fragment.appendChild(document.createTextNode(text.slice(lastIndex, index)));
                            }

                            const span = insertElement('span', fragment, { class: 'trigger' }, key);

                            const models = triggerResources[key.toLowerCase()];
                            if (models && models.size) {
                                const tooltip = models.size > 1 ? `<ul>${Array.from(models).map(m => `<li>${resourceToTooltip(m)}</li>`).join('')}</ul>` : resourceToTooltip(models.values().next().value);
                                span.setAttribute('lilpipe-text', tooltip);
                                span.setAttribute('lilpipe-type', 'trigger-word-model');
                            }

                            lastIndex = index + key.length;
                        });

                        if (lastIndex < text.length) {
                            fragment.appendChild(document.createTextNode(text.slice(lastIndex)));
                        }

                        node.replaceWith(fragment);
                    });
                });
            };

            const loadedResources = new Set();
            const resourcesFromCache = [];
            const loraWeights = meta['Lora weights'] ?? {}; // Fooocus thingy
            resources.forEach(item => {
                const modelKey = String(item.modelVersionId || item.hash || '').toUpperCase();
                let modelInfo = undefined;
                if (modelKey && this.#cache.modelVersions.has(modelKey)) {
                    modelInfo = this.#cache.modelVersions.get(modelKey);
                }

                if (item.weight === undefined && loraWeights[item.name] !== undefined) item.weight = Number(loraWeights[item.name]);

                const el = createResourceRowContent({
                    title: modelInfo?.model?.name || item.name || (item.modelVersionId ? `VersionId: ${item.modelVersionId}` : undefined) || (item.hash ? `Hash: ${item.hash}` : undefined) || 'Unknown',
                    version: modelInfo?.name || item.modelVersionName,
                    weight: item.weight !== undefined ? Number(item.weight) : undefined,
                    type: modelInfo?.model?.type ?? item.type ?? 'Unknown',
                    baseModel: modelInfo?.baseModel ?? 'Unknown base model',
                    href: modelInfo?.modelId && modelInfo?.name ? `#models?model=${modelInfo.modelId}&version=${modelInfo.name}` : undefined,
                    earlyAccessDeadline: modelInfo?.earlyAccessDeadline || modelInfo?.paidAccess?.endsAt || null,
                    permanentPaid: modelInfo?.paidAccess?.permanent || modelInfo?.paidAccess?.terms?.download?.price || false,
                    updatedAt: modelInfo?.updatedAt || null,
                });
                resourcesContainer.appendChild(el);

                if (modelInfo !== undefined) {
                    if (!modelInfo) {
                        el.classList.add('no-model');
                        el.prepend(getIcon('cross'));
                        return;
                    }
                    resourcesFromCache.push(modelInfo);
                    if (modelInfo.id && loadedResources.has(modelInfo.id)) {
                        el.remove();
                        return;
                    }
                    if (modelInfo.id) loadedResources.add(modelInfo.id);
                    el.setAttribute('data-link-preview', '');
                    return;
                }

                let fetchPromise = null;
                if (item.modelVersionId) fetchPromise = this.api.fetchModelVersionInfo(item.modelVersionId).catch(() => null);
                else if (item.hash) {
                    fetchPromise = this.api.fetchModelVersionInfo(item.hash, true).catch(() => {
                        if (item.hash.length <= 10) return null;

                        const AutoV2 = item.hash.substring(0, 10).toUpperCase();
                        if (this.#cache.modelVersions.has(AutoV2)) return this.#cache.modelVersions.get(AutoV2);

                        return this.api.fetchModelVersionInfo(AutoV2, true).then(info => {
                            const baseHash = item.hash.toUpperCase();
                            if (!info?.files?.some(file => file.hashes?.SHA256?.toUpperCase().startsWith(baseHash))) return null;

                            if (!this.#cache.modelVersions.has(AutoV2)) this.#cache.modelVersions.set(AutoV2, info);
                            return info;
                        }).catch(() => null);
                    });
                }

                if (!fetchPromise) return;

                el.classList.add('meta-resource-loading');
                const promise = fetchPromise.then(info => replaceResourceRow(info, item, el))
                .catch(() => replaceResourceRow(null, item, el))
                .finally(() => el.classList.remove('meta-resource-loading'));
                resourcePromises.push(promise);
            });

            if (resourcesFromCache.length) processResources(resourcesFromCache);

            if (resourcePromises.length) {
                Promise.all(resourcePromises)
                .then(processResources)
                .finally(() => resourcesContainer.classList.remove('meta-resources-loading'));
            } else {
                resourcesContainer.classList.remove('meta-resources-loading');
            }
        }

        return container;
    }

    static #parseMeta(meta) {
        if (!meta) return { resources: [] };

        // Used resources
        const resourceHashes = new Set();
        const resources = [];
        const HASH_SIZES = new Set([8, 10, 12, 64]);
        const HEX_RE = /^[0-9a-f]+$/i;
        const isValidHash = hash => typeof hash === 'string' && HASH_SIZES.has(hash.length) && HEX_RE.test(hash);
        const addResourceToList = resource => {
            if (!resource || typeof resource !== 'object') return;

            // extracting modelVersionId from urn
            if (resource.name?.startsWith('urn:') && !resource.modelVersionId) {
                const id = resource.name.substring(resource.name.lastIndexOf('@') + 1);
                const num = Number(id);
                if (Number.isInteger(num)) resource.modelVersionId = num;
            }

            const key = isValidHash(resource.hash) ? resource.hash.toUpperCase() : resource.modelVersionId;
            if (!key || resourceHashes.has(key)) return;

            resourceHashes.add(key);
            resources.push({ key, ...resource });
        };

        meta.civitaiResources?.forEach(addResourceToList);
        meta.modelVersionIds?.map(id => ({ modelVersionId: id })).forEach(addResourceToList);
        meta.resources?.forEach(addResourceToList);
        meta.additionalResources?.forEach(addResourceToList);
        if (meta.hashes) Object.entries(meta.hashes).forEach(([name, hash]) => addResourceToList({ hash, name }));
        // if (meta['TI hashes']) Object.keys(meta['TI hashes'])?.forEach(key => addResourceToList({ hash: meta['TI hashes'][key], name: key })); // There always seem to be no models for these hashes on CivitAI // The image where this key was seen: 82695882
        if (meta['Model hash']) addResourceToList({ hash: meta['Model hash'], name: meta['Model'] });

        return { resources };
    }

    // used only in link previews
    static #genCollectionCard(collection, options) {
        const { itemWidth, itemHeight, forceAutoplay } = options ?? {};

        const card = createElement('a', { 'data-id': collection.id, href: `#images?collection=${collection.id}`, style: `width: ${itemWidth}px; height: ${itemHeight}px;`, 'data-draggable-title': collection.name });
        let cardClassName = 'card model-card';

        // Image
        const previewMedia = collection.image;
        if (previewMedia) {
            const mediaElement = this.#genMediaElement({ media: previewMedia, className: 'card-background', width: itemWidth, height: itemHeight, allowResize: true, target: 'model-card', decoding: 'async', autoplay: forceAutoplay || SETTINGS.autoplay, passiveHoverPlay: true });
            mediaElement.setAttribute('inert', '');
            if (!SETTINGS.autoplay) {
                if (previewMedia?.type === 'video') cardClassName += ' video-hover-play';
                cardClassName += ' image-hover-play';
            }
            card.appendChild(mediaElement);
        } else {
            const cardBackgroundWrap = insertElement('div', card, { class: 'card-background', inert: '' });
            const noMedia = insertElement('div', cardBackgroundWrap, { class: 'media-element no-media' });
            noMedia.appendChild(getIcon('image'));
            insertElement('span', noMedia, undefined, window.languagePack?.errors?.no_media ?? 'No Media');
        }

        card.className = cardClassName;
        const cardContentWrap = insertElement('div', card, { class: 'card-content' });
        const cardContentTop = insertElement('div', cardContentWrap, { class: 'card-content-top' });
        const cardContentBottom = insertElement('div', cardContentWrap, { class: 'card-content-bottom' });

        // Collection category
        if (collection.mode) insertElement('div', cardContentTop, { class: 'badge model-type' }, collection.mode);
        if (collection.type) {
            const type = { Article: 'articles', Model: 'models', Image: 'images' }[collection.type] ?? collection.type;
            const typeText = window.languagePack?.text?.[type] ?? type;
            insertElement('div', cardContentTop, { class: 'badge model-type' }, typeText);
        }

        // Creator
        if (collection.user) cardContentBottom.appendChild(this.#genUserBlock(collection.user));

        // challengeDate (is this still exist?)
        if (collection.metadata && collection.metadata.challengeDate && collection.metadata.endsAt) {
            const challengeDate = new Date(collection.metadata.challengeDate);
            const endsAt = new Date(collection.metadata.endsAt);
            if (!isNaN(challengeDate.getTime()) && !isNaN(endsAt.getTime())) {
                insertElement('relative-time', cardContentBottom, { class: 'model-published-time', 'lilpipe-text': `${challengeDate.toLocaleString()} — ${endsAt.toLocaleString()}`, datetime: challengeDate.toISOString() });
            }
        }

        // Collection Name
        insertElement('div', cardContentBottom, { class: 'model-name' }, collection.name);

        return card;
    }

    static #genArticleCardProgressive = [
        { // base
            weight: 1,
            generator: (ctx) => {
                const { data: article, itemWidth, itemHeight, forceAutoplay } = ctx;

                ctx.cardSizeStyle = `width: ${itemWidth}px; height: ${itemHeight}px;`;

                let cardClassName = 'card model-card article-card';
                const card = createElement('a', { 'data-id': article.id, href: `#articles?article=${article.id}`, style: ctx.cardSizeStyle, 'data-draggable-title': article.title });

                ctx.previewMedia = article.coverImage && article.coverImage.nsfwLevel <= SETTINGS.browsingLevel ? article.coverImage : null;

                if (ctx.previewMedia) {
                    const previewMedia = ctx.previewMedia;
                    if (!previewMedia.hashColor && previewMedia.hash) previewMedia.hashColor = Blurhash.toHex(previewMedia.hash);
                    ctx.mediaContainer = insertElement('div', card, { class: `card-background media-container media-${previewMedia.type} loading`, style: `background-color: ${previewMedia.hashColor || 'transparent'}; ${ctx.cardSizeStyle}`, inert: '' });

                    if (!(forceAutoplay ?? SETTINGS.autoplay) && previewMedia.type === 'video') {
                        if (previewMedia?.type === 'video') cardClassName += ' video-hover-play';
                        cardClassName += ' image-hover-play';
                    }
                }
                card.className = cardClassName;

                ctx.card = card;

                return { element: card };
            }
        },
        { // blurhash
            weight: 5,
            generator: (ctx) => {
                const { data: article, mediaContainer, previewMedia, card, itemWidth, itemHeight, forceAutoplay } = ctx;

                if (article.coverImage) {
                    if (previewMedia) {
                        if (previewMedia.hash) this.#insertMediaBlurhash(mediaContainer, { media: previewMedia });

                        // play button
                        if (!(forceAutoplay ?? SETTINGS.autoplay) && previewMedia.type === 'video') {
                            const videoPlayButton = insertElement('div', mediaContainer, { class: 'video-play-button' });
                            videoPlayButton.appendChild(getIcon('play'));
                        }
                    } else {
                        ctx.mediaContainer = this.#genMediaNSFWBlur({ media: article.coverImage, width: itemWidth, height: itemHeight, className: 'card-background' });
                        ctx.mediaContainer.setAttribute('inert', '');
                        card.appendChild(ctx.mediaContainer);
                    }
                } else {
                    const cardBackgroundWrap = insertElement('div', card, { class: 'card-background', inert: '' });
                    const noMedia = insertElement('div', cardBackgroundWrap, { class: 'media-element no-media' });
                    noMedia.appendChild(getIcon('image'));
                    insertElement('span', noMedia, undefined, window.languagePack?.errors?.no_media ?? 'No Media');
                }
            }
        },
        { // full
            weight: 10,
            generator: (ctx) => {
                const { mediaContainer, previewMedia, card, data: article, itemWidth, itemHeight, forceAutoplay } = ctx;

                // card content
                const cardContentWrap = insertElement('div', card, { class: 'card-content' });
                const cardContentTop = insertElement('div', cardContentWrap, { class: 'card-content-top' });
                const cardContentBottom = insertElement('div', cardContentWrap, { class: 'card-content-bottom' });

                // Article category
                if (article.category) {
                    const badge = insertElement('div', cardContentTop, { class: 'badge model-type' }, article.category);
                    if (article.user?.isModerator) badge.prepend(getIcon('civitai'));
                }

                // Creator
                if (article.user) {
                    cardContentBottom.appendChild(this.#genUserBlock(article.user));
                    if (article.user.isModerator) card.classList.add('by-moderator');
                }

                // Article Name
                insertElement('div', cardContentBottom, { class: 'model-name' }, article.title);

                // publishedAt / createdAt
                const createdAt = new Date(article.publishedAt);
                const updatedAt = new Date(article.updatedAt || article.publishedAt);
                const isUpdated = Math.abs(+updatedAt - +createdAt) > 30 * 60 * 1000; // 30 m
                const publishedDates = isUpdated ? [{ label: 'Updated', date: updatedAt }, { label: 'Published', date: createdAt }] : [{ label: 'Published', date: createdAt }];
                const relativeTime = this.#genRelativeTime(publishedDates, 24 * 60 * 60 * 1000); // 24 h
                const relativeTimeWrapper = insertElement('span', cardContentBottom, { class: 'model-published-time' });
                relativeTimeWrapper.appendChild(relativeTime);

                // Stats
                const insertStats = (stats, parent) => {
                    stats.forEach(({ icon, value = 0, unit }) => {
                        const badge = document.createElement('div');
                        badge.textContent = value > 999 ? formatNumber(value) : value;
                        let className = 'article-stat';
                        if (!value) {
                            badge.setAttribute('inert', '');
                            className += ' badge-empty';
                        }
                        const lilpipeValue = value > 999 ? formatNumberIntl(value) : escapeHtml(value);
                        if (unit) {
                            const units = Array.isArray(unit) ? unit : window.languagePack?.units?.[unit];
                            badge.setAttribute('lilpipe-text', units ? `${lilpipeValue} ${escapeHtml(units[pluralIndex(value)])}` : lilpipeValue);
                        } else badge.setAttribute('lilpipe-text', lilpipeValue);
                        badge.prepend(getIcon(icon));
                        badge.className = className;
                        parent.appendChild(badge);
                    });
                };
                const statsContainer = insertElement('div', cardContentBottom, { class: 'article-stats' });
                const statsLeft = insertElement('div', statsContainer, { class: 'article-stats-left badge' });
                const statsRight = insertElement('div', statsContainer, { class: 'article-stats-right badge' });

                const stats = article.stats;
                insertStats([
                    { icon: 'bookmark', value: stats.collectedCount, unit: 'bookmark' },
                    { icon: 'chat', value: stats.commentCount, unit: 'comment' },
                    { icon: 'thunder', value: stats.tippedAmountCount, unit: ["Buzz", "Buzz", "Buzz"] }
                ], statsLeft);
                insertStats([
                    { icon: 'eye', value: stats.viewCount, unit: 'view' }
                ], statsRight);

                // Collapsed articles
                if (article._collapsedArticles?.length) {
                    card.classList.add('has-collapsed');
                    const collapsedWrap = insertElement('div', cardContentBottom, { class: 'collapsed-articles' });
                    insertElement('div', collapsedWrap, { class: 'collapsed-articles-header' }, `+${article._collapsedArticles.length} more`);

                    const collapsedList = insertElement('div', collapsedWrap, { class: 'collapsed-articles-list' });
                    for (const item of article._collapsedArticles) {
                        insertElement('a', collapsedList, { class: 'collapsed-article-link', href: `#articles?article=${item.id}` }, item.title);
                    }
                }

                // actual image
                if (previewMedia) {
                    mediaContainer.setAttribute('data-id', article.coverImage.id);
                    this.#insertMediaElement(mediaContainer, { media: previewMedia, width: itemWidth, height: itemHeight, allowResize: true, decoding: 'async', target: 'model-card', autoplay: forceAutoplay ?? SETTINGS.autoplay });
                }
            }
        }
    ];

    static #genArticleCard(article, options) {
        const ctx = { data: article, ...options };
        this.#genArticleCardProgressive.forEach(step => step.generator(ctx));
        return ctx.card;
    }

    static #genModelCardProgressive = [
        { // base
            weight: 1,
            generator: (ctx) => {
                const { data: model, itemWidth, itemHeight, version, forceAutoplay } = ctx;

                const modelVersion = version ? model.modelVersions.find(v => v.name === version || v.id === Number(version)) ?? model.modelVersions[0] : model.modelVersions[0];

                ctx.cardSizeStyle = `width: ${itemWidth}px; height: ${itemHeight}px;`;

                if (SETTINGS.cleanModelNames && model.cleanName === undefined) model.cleanName = this.#clenaModelName(model.name, model.type);

                let cardClassName = 'card model-card';
                const card = createElement('a', { 'data-id': model.id, href: `#models?model=${model.id}&version=${encodeURIComponent(modelVersion.name)}`, style: ctx.cardSizeStyle, 'data-draggable-title': `${SETTINGS.cleanModelNames ? model.cleanName : model.name} | ${modelVersion.name}` });

                // Select image
                const previewMedia = modelVersion.images?.find(media => media.nsfwLevel <= SETTINGS.browsingLevel);
                if (previewMedia) {
                    ctx.previewMedia = previewMedia;
                    if (!previewMedia.hashColor && previewMedia.hash) previewMedia.hashColor = Blurhash.toHex(previewMedia.hash);;
                    ctx.mediaContainer = insertElement('div', card, { class: `card-background media-container media-${previewMedia.type} loading`, style: `background-color: ${previewMedia.hashColor || 'transparent'}; ${ctx.cardSizeStyle}`, inert: '' });
                    if (!(forceAutoplay ?? SETTINGS.autoplay) && previewMedia.type === 'video') {
                        if (previewMedia.type === 'video') cardClassName += ' video-hover-play';
                        cardClassName += ' image-hover-play';
                    }
                } else if (modelVersion.images?.length) {
                    const closestNSFWLevel = Math.min(...modelVersion.images.map(m => m.nsfwLevel));
                    ctx.closestMedia = modelVersion.images.find(m => m.nsfwLevel === closestNSFWLevel);
                    ctx.mediaContainer = this.#genMediaNSFWBlur({ media: ctx.closestMedia, className: 'card-background', width: itemWidth, height: itemHeight });
                    ctx.mediaContainer.setAttribute('inert', '');
                    card.appendChild(ctx.mediaContainer);
                }

                card.className = cardClassName;

                ctx.card = card;
                ctx.modelVersion = modelVersion;

                return { element: card };
            }
        },
        { // blurhash
            weight: 5,
            generator: (ctx) => {
                const { data: model, mediaContainer, card, previewMedia, closestMedia, forceAutoplay } = ctx;

                if (previewMedia) {
                    if (previewMedia.hash) this.#insertMediaBlurhash(mediaContainer, { media: previewMedia });

                    // play button
                    if (!(forceAutoplay ?? SETTINGS.autoplay) && previewMedia.type === 'video') {
                        const videoPlayButton = insertElement('div', mediaContainer, { class: 'video-play-button' });
                        videoPlayButton.appendChild(getIcon('play'));
                    }
                } else if (closestMedia) {
                    const noMedia = insertElement('div', mediaContainer, { class: 'media-element nsfw-filter' });
                    const nsfwLabel = this.#convertNSFWLevelToString(closestMedia.nsfwLevel);
                    insertElement('div', noMedia, { class: `image-nsfw-level nsfw-level-${nsfwLabel || 'None'} badge` }, nsfwLabel);
                    if (closestMedia.hash) this.#insertMediaBlurhash(mediaContainer, { media: closestMedia });
                } else {
                    const cardBackgroundWrap = insertElement('div', card, { class: 'card-background', inert: '' });
                    const noMedia = insertElement('div', cardBackgroundWrap, { class: 'media-element no-media' });
                    noMedia.appendChild(getIcon('image'));
                    insertElement('span', noMedia, undefined, window.languagePack?.errors?.no_media ?? 'No Media');
                }
            }
        },
        { // full
            weight: 10,
            generator: (ctx) => {
                const { mediaContainer, card, data: model, modelVersion, previewMedia, itemWidth, itemHeight, forceAutoplay } = ctx;

                // card content
                const cardContentWrap = insertElement('div', card, { class: 'card-content' });
                const cardContentTop = insertElement('div', cardContentWrap, { class: 'card-content-top model-type-badges' });
                const cardContentBottom = insertElement('div', cardContentWrap, { class: 'card-content-bottom' });

                // Model Type
                const modelTypeWrap = insertElement('div', cardContentTop, { class: 'badge model-type', 'lilpipe-type': 'model-type' }, `${this.#types.labels[model.type] || model.type} · `);
                const getBaseModelLabel = baseModel => this.#models.labels[baseModel] ?? baseModel ?? '?';
                const getBaseModelLabelShort = baseModel => this.#models.labels_short[baseModel] ?? baseModel ?? '?';
                const hasVariants = model.baseModels?.length && model.baseModels.length > 1;
                insertElement('span', modelTypeWrap, hasVariants ? { class: 'has-variants' } : undefined, getBaseModelLabelShort(modelVersion.baseModel));
                assignDynamicLilpipe(modelTypeWrap, () => {
                    const fragment = new DocumentFragment();
                    const isRealModels = !model.modelVersions.some(version => version.isPlaceholderModel);

                    insertElement('h4', fragment, undefined, model.type);
                    const ul = insertElement('ul', fragment);

                    if (hasVariants) {
                        const modelsCount = {};
                        if (isRealModels) model.modelVersions.forEach(version => modelsCount[version.baseModel] ? modelsCount[version.baseModel]++ : (modelsCount[version.baseModel] = 1));
                        for (const b of model.baseModels) {
                            const li = insertElement('li', ul, b === modelVersion.baseModel ? { class: 'active' } : undefined, getBaseModelLabel(b));
                            if (modelsCount[b] > 1) insertElement('span', li, { class: 'badge-count' }, modelsCount[b]);
                        }
                    } else {
                        const li = insertElement('li', ul, { class: 'active' }, getBaseModelLabel(modelVersion.baseModel));
                        if (isRealModels) insertElement('span', li, { class: 'badge-count' }, model.modelVersions.length);
                    }
                    return fragment;
                });

                // Availability
                let availabilityBadge = null;
                if (modelVersion.availability !== 'Public') availabilityBadge = modelVersion.availability;
                else if (modelVersion.earlyAccessDeadline) availabilityBadge = 'EarlyAccess';
                else if (modelVersion.paidAccess?.permanent) availabilityBadge = 'Paid'; // Here terms (modelVersion.paidAccess?.terms?.download?.price) is empty
                else {
                    if (model._modelUpdatedRecently === undefined) model._modelUpdatedRecently = model.modelVersions.find(version => (version.publishedAt ?? version.createdAt) > CONFIG.minDateForNewBadge);
                    if (model._modelUpdatedRecently) availabilityBadge = model.modelVersions.length > 1 ? 'Updated' : 'New';
                }
                if (availabilityBadge) {
                    const badge = insertElement('div', cardContentTop, { class: `badge model-availability badge-with-value badge-value-${availabilityBadge}` }, window.languagePack?.text?.[availabilityBadge] ?? availabilityBadge);
                    let date = null, modelName = null;
                    if (availabilityBadge === 'EarlyAccess' && modelVersion.earlyAccessDeadline) {
                        date = new Date(modelVersion.earlyAccessDeadline);
                        modelName = modelVersion.name;
                    } else if (modelVersion.availability === 'Public' && model._modelUpdatedRecently) {
                        date = new Date(model._modelUpdatedRecently.publishedAt ?? model._modelUpdatedRecently.createdAt);
                        modelName = model._modelUpdatedRecently.name;
                    }
                    if (date && !isNaN(date.getTime())) {
                        if (forceAutoplay) {
                            const updatedAtISO = date.toISOString();
                            insertElement('relative-time', cardContentTop, { class: 'dark-text', datetime: updatedAtISO });
                        } else {
                            assignDynamicLilpipe(badge, () => {
                                const updatedAtISO = date.toISOString();
                                const fragment = new DocumentFragment();
                                insertElement('b', fragment, { class: 'model-name' }, modelName || '');
                                insertElement('relative-time', fragment, { class: 'dark-text', datetime: updatedAtISO });
                                insertElement('br', fragment);
                                const dateDay = insertElement('span', fragment, undefined, `${date.toLocaleDateString()} `);
                                insertElement('span', dateDay, { class: 'dark-text' }, date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
                                return fragment;
                            });
                        }
                    }
                }

                // Creator
                if (model.creator) cardContentBottom.appendChild(this.#genUserBlock(model.creator));

                // Model Name
                insertElement('div', cardContentBottom, { class: 'model-name' }, SETTINGS.cleanModelNames && model.cleanName ? model.cleanName : model.name);
                if (modelVersion.name) {
                    const wrap = insertElement('div', cardContentBottom, { class: 'model-name model-version-name' }, `${modelVersion.name} • `);
                    insertElement('relative-time', wrap, { datetime: modelVersion.publishedAt });
                }

                // Stats
                const statsSource = SETTINGS.showCurrentModelVersionStats && modelVersion.stats ? modelVersion.stats : model.stats;
                const statsWarning = SETTINGS.showCurrentModelVersionStats && !modelVersion.stats;
                const statsContainer = this.#genStats([
                    { icon: 'download', value: statsSource.downloadCount, unit: 'download' },
                    { icon: 'like', value: statsSource.thumbsUpCount, unit: 'like' },
                    { icon: 'chat', value: model.stats.commentCount, unit: 'comment' },
                    // { icon: 'bookmark', value: model.stats.favoriteCount, unit: 'bookmark' }, // Always empty (API does not give a value, it is always 0)
                ]);
                if (statsWarning) {
                    statsContainer.classList.add('data-unknown');
                    const badge = insertElement('div', statsContainer, { class: 'badge badge-unknown' });
                    badge.appendChild(getIcon('warning'));
                    badge.setAttribute('lilpipe-text', window.languagePack?.text?.versionStatisticsNotAvailable || 'Version statistics are not available');
                }
                cardContentBottom.appendChild(statsContainer);

                // actual image
                if (previewMedia) {
                    mediaContainer.setAttribute('data-id', previewMedia.id);
                    this.#insertMediaElement(mediaContainer, { media: previewMedia, width: itemWidth, height: itemHeight, allowResize: true, decoding: 'async', target: 'model-card', autoplay: forceAutoplay ?? SETTINGS.autoplay });
                }
            }
        }
    ];

    static #genModelCard(model, options) {
        // Note: Adds a "_modelUpdatedRecently" field to the model object
        const ctx = { data: model, ...options };
        this.#genModelCardProgressive.forEach(step => step.generator(ctx));
        return ctx.card;
    }

    static #genImageCardProgressive = [
        { // base
            weight: 1,
            generator: (ctx) => {
                const { data, itemWidth, forceAutoplay } = ctx;

                let image = data;
                if (image instanceof Set) {
                    ctx.postSize = image.size;
                    image = image.values().next().value;
                };

                const draggableTitle = (window.languagePack?.text?.image_by ?? 'Image by {username}').replace('{username}', image.username || 'user');

                if (!ctx.itemHeight) {
                    const ratio = image.width / image.height;
                    ctx.itemHeight = itemWidth / ratio;
                }

                ctx.cardSizeStyle = `width: ${itemWidth}px; height: ${ctx.itemHeight}px;`;

                let cardClassName = 'card image-card';
                const card = createElement('a', { 'data-id': image.id, href: `#images?image=${encodeURIComponent(image.id)}&nsfw=${image.browsingLevel ? this.#convertNSFWLevelToString(image.browsingLevel) : image.nsfwLevel ?? image.nsfw}`, style: ctx.cardSizeStyle, 'data-draggable-title': draggableTitle });

                if (!image.hashColor && image.hash) {
                    image.hashColor = Blurhash.toHex(image.hash);

                    // The site doesn't provide blurhash for videos, it's always black
                    if (image.hashColor === '#000000' && image.type === 'video') image.hashColor = 'transparent';
                }
                const mediaContainer = insertElement('div', card, { class: `card-background media-container media-${image.type} loading`, style: `background-color: ${image.hashColor || 'transparent'}; ${ctx.cardSizeStyle}`, inert: '' });

                if (!(forceAutoplay ?? SETTINGS.autoplay) && image.type === 'video') {
                    if (image?.type === 'video') cardClassName += ' video-hover-play';
                    cardClassName += ' image-hover-play';
                }
                card.className = cardClassName;

                ctx.card = card;
                ctx.mediaContainer = mediaContainer;
                ctx.image = image;

                return { element: card };
            }
        },
        { // blurhash
            weight: 5,
            generator: (ctx) => {
                const { image, mediaContainer, forceAutoplay } = ctx;

                // blurhash
                if (image.hash) this.#insertMediaBlurhash(mediaContainer, { media: image });

                // play button
                if (!(forceAutoplay ?? SETTINGS.autoplay) && image.type === 'video') {
                    const videoPlayButton = insertElement('div', mediaContainer, { class: 'video-play-button' });
                    videoPlayButton.appendChild(getIcon('play'));
                }
            }
        },
        { // full
            weight: 10,
            generator: (ctx) => {
                const { mediaContainer, card, image, itemWidth, itemHeight, forceAutoplay } = ctx;

                // card content
                const cardContentWrap = insertElement('div', card, { class: 'card-content' });
                const cardContentTop = insertElement('div', cardContentWrap, { class: 'card-content-top' });
                const cardContentBottom = insertElement('div', cardContentWrap, { class: 'card-content-bottom' });

                // user and createdAt
                const creator = this.#genUserBlock({ id: image.userId, username: image.username, group: image.usergroup ?? null });
                if (image.createdAt) {
                    const createdAt = new Date(image.createdAt);
                    const relativeTime = this.#genRelativeTime([{ label: 'Published', date: createdAt }]);
                    relativeTime.className = 'image-created-time';
                    creator.appendChild(relativeTime);
                }
                cardContentTop.appendChild(creator);

                // badges
                const nsfwLevel = typeof image.nsfwLevel === 'number' ? this.#convertNSFWLevelToString(image.nsfwLevel) : image.nsfwLevel;
                if (nsfwLevel !== 'None' || ctx.postSize > 1) {
                    const badgesContainer = insertElement('div', cardContentTop, { class: 'badges other-badges' });
                    if (nsfwLevel !== 'None') insertElement('div', badgesContainer, { class: `image-nsfw-level nsfw-level-${nsfwLevel || 'None'} badge` }, nsfwLevel);
                    if (ctx.postSize > 1) {
                        const metaIconContainer = insertElement('div', badgesContainer, { class: 'badge' }, ctx.postSize > 99 ? '99+' : ctx.postSize);
                        metaIconContainer.appendChild(getIcon('image'));
                    }
                }

                // A note that the image is cropped
                // if (Math.abs(itemWidth / itemHeight - image.width / image.height) > .01) {
                //     const metaIconContainer = insertElement('div', badgesContainer, { class: 'image-meta badge', 'lilpipe-text': 'TODO' });
                //     metaIconContainer.appendChild(getIcon('minimize'));
                // }

                // duration + audio
                if (image.type === 'video' && image.duration) {
                    const badges = createElement('div', { class: 'badges' });
                    insertElement('div', badges, { class: 'badge' }, formatTime(image.duration));
                    if (image.audio) insertElement('div', badges, { class: 'badge' }).appendChild(getIcon('sound'));
                    cardContentBottom.appendChild(badges);
                }

                // stats
                const stats = image.stats ?? {};
                const statsContainer = this.#genStats([
                    { iconString: '👍', value: stats.likeCount, unit: 'like' },
                    { iconString: '👎', value: stats.dislikeCount, unit: 'dislike' },
                    { iconString: '😭', value: stats.cryCount, unit: 'cry' },
                    { iconString: '❤️', value: stats.heartCount, unit: 'heart' },
                    { iconString: '🤣', value: stats.laughCount, unit: 'laugh' },
                    { iconString: '💬', value: stats.commentCount, unit: 'comment' },
                ], true);
                cardContentBottom.appendChild(statsContainer);

                // actual image
                mediaContainer.setAttribute('data-id', image.id);
                this.#insertMediaElement(mediaContainer, { media: image, width: itemWidth, height: itemHeight, decoding: 'async', target: 'image-card', autoplay: forceAutoplay ?? SETTINGS.autoplay });
            }
        }
    ];

    static #genImageCard(image, options) {
        const ctx = { data: image, ...options };
        this.#genImageCardProgressive.forEach(step => step.generator(ctx));
        return ctx.card;
    }

    static #genModel3dCardProgressive = [

    ];

    static #genModel3dCard(model3d, options) {
        const ctx = { data: model3d, ...options };
        this.#genModel3dCardProgressive.forEach(step => step.generator(ctx));
        return ctx.card;
    }

    static #genUserBlock(userInfo) {
        let className = 'user-info';
        const container = createElement('div', { class: 'user-info', 'data-id': userInfo.id || -1 });

        const userGroup = userInfo.id ? CONFIG.userGroups[userInfo.id] : null;
        if (userGroup?.startsWith('civ_')) userInfo.isModerator = true;

        if (userInfo.deletedAt) className += ' user-deleted';
        if (userInfo.isModerator) className += ' user-moderator';


        if (userGroup) className += ` user-${userGroup}`;
        container.className = className;

        const imageSize = Math.round(userInfo.imageSize || 48);
        const imageSizeDpr = Math.round(imageSize * this.#devicePixelRatio);
        if (userInfo.image !== undefined) {
            if (userInfo.image) {
                container.style.setProperty('--image-size', imageSize + 'px');
                const src = `${userInfo.image.replace(this.#regex.urlParamWidth, `/width=${this.#getNearestServerSize(imageSizeDpr)},optimized=true/`)}?width=${imageSizeDpr}&height=${imageSizeDpr}&fit=crop${SETTINGS.autoplay ? '' : '&format=webp'}&target=user-image`;

                if (!this.#cachedUserImages.get(src)) this.#cachedUserImages.set(src, new Set());

                const pool = this.#cachedUserImages.get(src);

                let img = null;
                if (pool.size > 0) {
                    const it = pool.values();
                    img = it.next().value;
                    pool.delete(img);
                }

                if (img === null) {
                    img = createElement('img', { alt: userInfo.username?.substring(0, 2) ?? 'NM', decoding: 'async', fetchPriority: 'low', src });
                    if (!SETTINGS.disableCrossorigin) img.setAttribute('crossorigin', 'anonymous');
                }

                container.appendChild(img);
            }
            else insertElement('div', container, { class: 'no-media' }, userInfo.username?.substring(0, 2) ?? 'NM');
        }

        const hasBadge = userInfo.group || userInfo.isModerator;
        const usernameText = userInfo.url && userInfo.url[0] === '#'
            ? insertElement('a', container, { class: 'user-username' + (hasBadge ? ' has-badge' : ''), href: userInfo.url }, userInfo.username)
            : insertElement('span', container, { class: 'user-username' + (hasBadge ? ' has-badge' : '')}, userInfo.username);

        if (userInfo.group) {
            if (userInfo.group === 'OP') insertElement('div', usernameText, { class: 'badge user-group', 'data-group': 'OP' }, 'OP');
        }
        if (userInfo.isModerator) {
            const badge = insertElement('div', usernameText, { class: 'user-badge' });
            badge.appendChild(getIcon('civitai'));
        }

        return container;
    }

    static #genRelativeTime(list, minDiffMs = null) {
        const formatDate = d => d.toLocaleDateString();
        const formatTime = d => d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        for (const d of list) {
            if (!(d.date instanceof Date)) d.date = new Date(d.date);
            if (isNaN(d.date.getTime())) d.date = null;
        }

        const sorted = list.filter(d => d.date instanceof Date).sort((a, b) => b.date - a.date);

        if (sorted.length === 0) {
            return createElement('span', undefined, 'Invalid Date');
        }

        const tooltipGenerator = () => {
            const fragment = new DocumentFragment();

            for (const d of sorted) {
                const itemDiv = createElement('div', { style: 'margin-block-start:.5em' });

                const topDiv = createElement('div');
                const bold = createElement('b', undefined, window.languagePack?.text?.[d.label] || d.label);
                const relTimeSpan = createElement('span', { class: 'dark-text' });
                const relTimeEl = createElement('relative-time', { datetime: d.date.toISOString() });
                relTimeSpan.append(' (', relTimeEl, ')');
                topDiv.append(bold, relTimeSpan);

                const bottomDiv = createElement('div', undefined, `${formatDate(d.date)} `);
                const timeSpan = createElement('span', { class: 'dark-text' }, formatTime(d.date));
                bottomDiv.append(timeSpan);

                itemDiv.append(topDiv, bottomDiv);
                fragment.appendChild(itemDiv);
            }

            return fragment;
        };

        if (typeof minDiffMs !== 'number' || sorted.length === 1) {
            const relativeTime = createElement('relative-time', { datetime: sorted[0].date.toISOString() });
            assignDynamicLilpipe(relativeTime, tooltipGenerator);
            return relativeTime;
        }

        const first = sorted[0];
        const last = sorted[sorted.length - 1];
        const diff = first.date - last.date;

        if (diff < minDiffMs || timeAgoSameBucket(last.date, first.date)) {
            const relativeTime = createElement('relative-time', { datetime: first.date.toISOString() });
            assignDynamicLilpipe(relativeTime, tooltipGenerator);
            return relativeTime;
        }

        const wrapper = createElement('span', { class: 'relative-time-multi' });
        assignDynamicLilpipe(wrapper, tooltipGenerator);
        const firstEl = createElement('relative-time', { datetime: first.date.toISOString() });
        const secondWrap = createElement('span', { class: 'relative-time-secondary' });
        const secondEl = createElement('relative-time', { datetime: last.date.toISOString() });
        secondWrap.append(' (', secondEl, ')');
        wrapper.append(firstEl, secondWrap);

        return wrapper;
    }

    static #genMediaNSFWBlur(options) {
        // Note: Adds a "hashColor" field to the media object
        const { media, className: baseClassName = null, width, height = undefined } = options;
        const ratio = media.width / media.height;
        const styleString = width && height ? `width: ${width}px; height: ${height}px;` : `aspect-ratio: ${this.#round(ratio)};`;
        const mediaContainer = createElement('div', { 'data-id': media.id ?? -1, 'data-nsfw-level': media.nsfwLevel, style: styleString });
        const noMedia = insertElement('div', mediaContainer, { class: 'media-element nsfw-filter' });
        const nsfwLabel = this.#convertNSFWLevelToString(media.nsfwLevel);
        insertElement('div', noMedia, { class: `image-nsfw-level nsfw-level-${nsfwLabel || 'None'} badge` }, nsfwLabel);

        mediaContainer.className = baseClassName ? `${baseClassName} media-container media-hidden` : 'media-container media-hidden';

        if (media.hash) {
            if (!media.hashColor) media.hashColor = Blurhash.toHex(media.hash);
            mediaContainer.style.backgroundColor = media.hashColor;

            this.#insertMediaBlurhash(mediaContainer, { media });
        }

        return mediaContainer;
    }

    static #genMediaElement(options) {
        // Note: Adds a "hashColor" field to the media object
        const { media, autoplay = SETTINGS.autoplay, passiveHoverPlay = false, className: baseClassName = null, width, height = undefined } = options;
        const ratio = media.width / media.height;
        const styleString = width && height ? `width: ${width}px; height: ${height}px;` : `aspect-ratio: ${this.#round(ratio)};`;
        const mediaContainer = createElement('div', { 'data-id': media.id ?? -1, 'data-nsfw-level': media.nsfwLevel, style: styleString });
        let mediaElement;
        let className = baseClassName ? `${baseClassName} media-container loading` : 'media-container loading';

        if (media.type === 'image') {
            className += ' media-image';
            if (!autoplay && !options.original && !passiveHoverPlay) className += ' image-hover-play';
        } else if (media.type === 'video') {
            className += ' media-video';
            if (autoplay) {
                className += ' video-autoplay';
            } else {
                if (!passiveHoverPlay) className += ' video-hover-play';
                const videoPlayButton = insertElement('div', mediaContainer, { class: 'video-play-button' });
                videoPlayButton.appendChild(getIcon('play'));
            }
        }
        mediaContainer.className = className;

        if (options.loading === 'lazy') {
            onTargetInViewport(mediaContainer, () => this.#insertMediaElement(mediaContainer, options));
        } else {
            mediaElement = this.#insertMediaElement(mediaContainer, options);
        }

        if (media.hash) {
            if (!media.hashColor) media.hashColor = Blurhash.toHex(media.hash);
            mediaContainer.style.backgroundColor = media.hashColor;

            if (!mediaElement || !mediaElement.complete || mediaElement.naturalWidth === 0) this.#insertMediaBlurhash(mediaContainer, { media });
        }

        return mediaContainer;
    }

    static #insertMediaBlurhash(mediaContainer, options) {
        const { media } = options;
        const blurSize = CONFIG.appearance.blurHashSize;
        const ratio = media.width / media.height;
        const blurW = ratio > 1 ? Math.round(blurSize * ratio) : blurSize;
        const blurH = ratio > 1 ? blurSize : Math.round(blurSize / ratio);
        const previewUrl = `${CONFIG.local_urls.blurHash}?hash=${encodeURIComponent(media.hash)}&width=${blurW}&height=${blurH}`;
        mediaContainer.style.backgroundImage = `url(${previewUrl})`;
    }

    static #insertMediaElement(mediaContainer, options) {
        const { media, width, height = undefined, allowResize = false, loading = 'auto', target = null, controls = false, original = false, autoplay = SETTINGS.autoplay, decoding = 'auto', allowAnimated = false, playsinline = true, setMediaElementOriginalSizes = false } = options;
        const ratio = media.width / media.height;
        const targetWidth = Math.round(Math.max(width, height ? (height * ratio) : 0) * this.#devicePixelRatio);
        const realWidth = this.#getNearestServerSize(targetWidth);
        const size = `width=${realWidth},`; // You can't specify "not a jackal image trying to upscale"... if you just don't specify the size, it might return normally, the original resolution, or it might return a jackal 4096px
        // const size = realWidth < media.width || media.type === 'video' ? `width=${realWidth},` : '';
        const resized = allowResize && width && height && Math.min(realWidth, media.width) > (width * this.#devicePixelRatio) * 1.72;
        let paramString = target ? (`?target=${target}`) : '';
        // Crop image if result is 30% wider than required
        if (resized) paramString = `${paramString}${paramString ? '&' : '?'}width=${this.#round(width * this.#devicePixelRatio)}&height=${this.#round(height * this.#devicePixelRatio)}&quality=.84&fit=crop${allowAnimated ? '' : '&format=webp'}`;
        const widthString = original ? '/original=true/' : `/${size}anim=false,optimized=true/`;
        const urlOriginal = media.url || 'src/icons/error.png'; // API can return image without any url
        const urlBase = urlOriginal.includes('/original=true/') ? urlOriginal.replace('/original=true/', widthString) : urlOriginal.replace(this.#regex.urlParamWidth, widthString);
        const url = `${urlBase}${paramString}`;
        const mediaElement = createElement('img', { alt: ' ' });
        if (!SETTINGS.disableCrossorigin) mediaElement.setAttribute('crossorigin', 'anonymous');
        let className = 'media-element';
        let src;

        if (media.type === 'image') {
            src = original ? url : (autoplay || allowAnimated ? url.replace(this.#regex.urlParamAnimFalse, '') : url);
        } else if (media.type === 'video') {
            const source = original ? urlBase : urlBase.replace('anim=false', 'anim=false,transcode=true');

            // Video does not need any local parameters (video elements are skipped in sw)
            const videoSrc = source.replace(this.#regex.urlParamAnimFalse, '');

            // Force the poster to be resized to what the server should return anyway (it doesn't always return the correct size)
            if (!resized) paramString = `${paramString}${paramString ? '&' : '?'}width=${realWidth}&quality=.84&format=webp`;

            const posterBaseRaw = source.replace(this.#regex.urlEndsOnMp4, '.jpeg');
            const posterBase = original ? posterBaseRaw.replace('/original=true/', '/anim=false,transcode=true,optimized=true/') : posterBaseRaw;
            let poster = src = `${posterBase}${paramString}`;

            if (this.#cache.badPosters.has(posterBase)) {
                poster = src = '';
            }

            mediaContainer.setAttribute('data-src', videoSrc);
            mediaContainer.setAttribute('data-poster', poster);
            mediaContainer.setAttribute('data-timestamp', 0);
            if (playsinline) mediaContainer.setAttribute('data-playsinline', true);
            if (controls) mediaContainer.setAttribute('data-controls', true);

            if (autoplay) enableAutoPlayOnVisible(mediaContainer);
        }

        mediaElement.className = className;
        if (loading === 'eager') mediaElement.loading = loading;
        if (decoding === 'sync' || decoding === 'async') mediaElement.decoding = decoding;

        if (setMediaElementOriginalSizes) {
            mediaElement.style.cssText = `width: ${media.width}px; height: ${media.height}px;`;
        } else if (width && height) {
            mediaElement.style.cssText = `width: ${width}px; height: ${height}px;`;
        } else {
            mediaElement.style.cssText = `aspect-ratio: ${this.#round(ratio)};`;
        }
        if (resized && width && height) mediaContainer.setAttribute('data-resize', `${width}:${height}`);

        mediaContainer.prepend(mediaElement);

        // Set the src AFTER inserting it into the DOM, otherwise the browser decodes the image twice...
        if (src) mediaElement.setAttribute('src', src);

        return mediaElement;
    }

    static #genMediaPreviewFromPrevPage(mediaElement, mediaId) {
        mediaElement = (mediaElement.classList.contains('media-container') ? mediaElement : mediaElement.querySelector('.media-container')) ?? mediaElement;
        const mediaOriginal = this.appElement.querySelector(`.media-container[data-id="${mediaId}"]:not([data-resize])`); // The resizing animation seems extremely unpleasant and out of place
        // const mediaOriginal = this.appElement.querySelector(`.media-container[data-id="${mediaId}"]`);
        let previewImageOriginal = mediaOriginal?.querySelector(`.media-element`);
        if (!(previewImageOriginal instanceof HTMLElement)) return Promise.resolve();

        const fullMedia = mediaElement.querySelector('.media-element');
        if (!fullMedia) return Promise.resolve();

        const isImage = fullMedia.tagName === 'IMG';
        const resized = mediaOriginal.getAttribute('data-resize')?.split(':').map(c => +c);

        let timestamp = 0;
        if (mediaElement.classList.contains('media-video')) {
            timestamp = +(
                previewImageOriginal instanceof HTMLVideoElement
                ? previewImageOriginal.currentTime
                : mediaOriginal.getAttribute('data-timestamp')
            ) || 0;
            mediaElement.setAttribute('data-timestamp', timestamp);
        }

        if (previewImageOriginal.tagName === 'VIDEO') {
            if (mediaOriginal.hasAttribute('data-autoplay')) pauseVideo(mediaOriginal, 'data-autoplay');
            else if (mediaOriginal.classList.contains('focus-play')) pauseVideo(mediaOriginal, 'focus-play');
            previewImageOriginal = mediaOriginal.querySelector(`.media-element`);
        }

        const previewImage = previewImageOriginal?.cloneNode(true);
        if (!(previewImage instanceof HTMLElement)) return Promise.resolve();

        previewImage.classList.add('media-preview-image');
        previewImage.setAttribute('inert', '');
        previewImage.style.cssText = fullMedia.style.cssText;

        const previewWrap = createElement('div', { class: 'media-preview-wrapper' });
        previewWrap.appendChild(previewImage);
        if (previewImage instanceof HTMLVideoElement) {
            if (!previewImage.paused) previewImage.pause();
            if (timestamp) previewImage.currentTime = timestamp;
            if (!previewImage.hasAttribute('src')) return Promise.resolve();
        } else if (previewImage instanceof HTMLImageElement) {
            if (!previewImage.hasAttribute('src')) return Promise.resolve();
        } else if (previewImage instanceof HTMLCanvasElement && previewImageOriginal instanceof HTMLCanvasElement) {
            previewImage.width = previewImageOriginal.width;
            previewImage.height = previewImageOriginal.height;
            const ctx = previewImage.getContext('2d');
            ctx.drawImage(previewImageOriginal, 0, 0);
        }

        previewWrap.appendChild(Controller.genLoadingIndicator());

        let isReady = false, onReady = null;
        const loadingStart = Date.now();

        const onFullMediaReady = () => {
            if (isReady) return;
            isReady = true;

            const isInstant = Date.now() - loadingStart <= 10;
            requestAnimationFrame(() => {
                if (isInstant) {
                    previewWrap.remove();
                    return;
                }
                if (resized) {
                    const fullMedia = mediaElement.querySelector('.media-element:not([inert])');
                    const [tw, th] = resized;
                    const ow = fullMedia.width;
                    const oh = fullMedia.height;
                    const scaleFactor = Math.max(tw / ow, th / oh);
                    const scale = (ow * scaleFactor) / tw;
                    if (scale && scale !== 1 && scale >= .01 && scale <= 4) {
                        animateElement(fullMedia, {
                            keyframes: { scale: [scale, 1] },
                            duration: 200,
                            fill: 'backwards',
                            easing: 'ease'
                        });
                        previewWrap.remove();
                        return;
                    }
                }

                animateElement(previewWrap, {
                    keyframes: { opacity: [1, 0] },
                    duration: 200,
                    easing: 'ease'
                }).then(() => previewWrap.remove());
            });
            onReady?.();
        };

        const waitForReady = () => {
            if (!mediaElement.contains(fullMedia)) {
                onFullMediaReady();
                return;
            }

            let posterImg = null, timeoutId = null;

            const cleanup = () => {
                if (timeoutId) clearTimeout(timeoutId);
                fullMedia.removeEventListener('error', onload);
                fullMedia.removeEventListener('load', onload);
                fullMedia.removeEventListener('canplay', onload);
                if (posterImg) {
                    posterImg.removeEventListener('load', onload);
                    posterImg.removeEventListener('error', onload);
                    posterImg = null;
                }
                observer.disconnect();
            };
            const onload = e => {
                cleanup();

                if (e && e.type === 'error') {
                    onFullMediaReady();
                    return;
                }

                if (isImage && mediaElement.contains(fullMedia)) {
                    fullMedia.decode?.().catch(() => {}).finally(onFullMediaReady);
                } else {
                    onFullMediaReady();
                }
            }

            // Force fallback if loading takes longer than 5 seconds
            timeoutId = setTimeout(() => {
                console.log('Preview hidden - timeout.');
                cleanup();
                onFullMediaReady();
            }, 8000);

            // This is necessary because the image can be replaced with a video when it is ready
            const observer = new MutationObserver(() => {
                if (!mediaElement.contains(fullMedia)) {
                    cleanup();
                    onFullMediaReady();
                }
            });

            observer.observe(mediaElement, { childList: true, subtree: false });

            // Error handling
            fullMedia.addEventListener('error', onload, { once: true });

            // There is always an image here, because mediaElement no longer creates videos, they are created elsewhere when they hit the screen
            if (!isImage) {
                if (fullMedia.readyState >= 3) return onload();

                // since the video may have preload=none, need to track at least the loading of the poster
                const posterUrl = fullMedia.poster;
                if (posterUrl) {
                    posterImg = new Image();
                    posterImg.addEventListener('load', onload, { once: true });
                    posterImg.addEventListener('error', onload, { once: true });
                    posterImg.src = posterUrl;
                }

                fullMedia.addEventListener('canplay', onload, { once: true });
                return;
            }

            if (!mediaElement.classList.contains('media-video') || !timestamp) {
                if (fullMedia.complete && fullMedia.naturalWidth !== 0) onload();
                else fullMedia.addEventListener('load', onload, { once: true });
                return;
            }

            // If the video has "video-autoplay", you just need to wait for the observer to trigger; otherwise, start and stop the video
            if (mediaElement.classList.contains('video-autoplay')) return;

            // Start and stop the video to get the correct frame if autoplay is off
            observer.disconnect();
            return playVideo(mediaElement, 'data-autoplay')
            .then(() => pauseVideo(mediaElement, 'data-autoplay'))
            .catch(() => null)
            .finally(() => onload());
        };

        mediaElement.prepend(previewWrap);
        waitForReady();

        return new Promise(resolve => {
            onReady = resolve;
        });
    }

    static #genArticlesListFilters(onAnyChange, startValues, options = {}) {
        const { period = true } = options;

        const filterValueDefault = {
            sort: {
                value: 'Recently Updated',
                options: this.#listFilters.sortArticles
            },
            period: {
                value: 'Month',
                options: this.#listFilters.periodOptions
            }
        };

        // Prepare filter object
        const filtersObject = {};
        for (const key in filterValueDefault) {
            const rawValue = startValues?.[key];
            const value =  typeof rawValue === 'string' && rawValue.includes(',') ? rawValue.split(',')[0].trim() : rawValue;
            filtersObject[key] = value && filterValueDefault[key].options.includes(value) ? value : filterValueDefault[key].value;
        }

        const setValueList = (key, value) => {
            filtersObject[key] = value && filterValueDefault[key].options.includes(value) ? value : filterValueDefault[key].value;
        };
        const getValueList = (key) => {
            return filtersObject[key];
        };
        const list = [
            { type: 'list',
                key: 'sort',
                label: window.languagePack?.text?.sort ?? 'Sort',
                options: filterValueDefault.sort.options,
                setValue: newValue => setValueList('sort', newValue),
                getValue: () => getValueList('sort'),
                labels: this.#listFilters.genLabels(filterValueDefault.sort.options, 'sortOptions')
            },
            period ? { type: 'list',
                key: 'period',
                label: window.languagePack?.text?.period ?? 'Period',
                options: filterValueDefault.period.options,
                setValue: newValue => setValueList('period', newValue),
                getValue: () => getValueList('period'),
                labels: this.#listFilters.genLabels(filterValueDefault.period.options, 'periodOptions')
            } : null
        ];

        return {
            filtersObject,
            element: this.#genFilters(list, onAnyChange)
        };
    }

    static #genImagesListFilters(onAnyChange, startValues, options = {}) {
        const { baseModels = true, types = true, groupImagesByPost = true, period = true, hideImagesWithoutResources = true } = options;
        const modelBadges = { image: 'image', video: 'movie', audio: 'music', edit: 'edit', closed: 'lock' };
        const modelBadgesOrder = [ 'closed', 'edit', 'image', 'video', 'audio' ];

        const hideUnpopular = SETTINGS.hideUnpopularModels;
        const hideClosed = SETTINGS.hideClosedModels;
        const collapseTurbo = SETTINGS.collapseTurbo;
        const hideSet = hideUnpopular ? new Set(CONFIG.filters.unpopularModels) : null;
        const modelsTags = this.#models.tags;
        const collapsedModels = this.#models.collapse;
        const collapseHideList = this.#models.collapseHideList;

        const filterValueDefault = {
            baseModels: {
                value: 'All',
                options: [
                    'All',
                    ...this.#models.options.filter(m => {
                        if (hideSet?.has(m)) return false;
                        if (hideClosed && modelsTags[m]?.includes('closed')) return false;
                        if (collapseTurbo && collapseHideList.has(m)) return false;
                        return true;
                    })
                ]
            },
            types: {
                value: 'All',
                options: [ 'All', ...this.#listFilters.imagesTypeOptions ]
            },
            sort: {
                value: 'Most Reactions',
                options: this.#listFilters.sortImages
            },
            period: {
                value: 'Month',
                options: this.#listFilters.periodOptions
            }
        };

        const modelsOptions = filterValueDefault.baseModels.options;
        const modelsBadges = {};
        for (const model of modelsOptions) {
            const tags = modelsTags[model];
            const badges = [];

            if (tags) {
                for (const tag of modelBadgesOrder) {
                    if (tags.includes(tag)) {
                        badges.push({ type: 'icon', icon: modelBadges[tag], value: tag });
                    }
                }
            }

            modelsBadges[model] = badges;
        }

        // Prepare filter object
        const filtersObject = {};
        for (const key in filterValueDefault) {
            const rawValue = startValues?.[key];
            const value =  typeof rawValue === 'string' && rawValue.includes(',') ? rawValue.split(',')[0].trim() : rawValue;
            filtersObject[key] = value && filterValueDefault[key].options.includes(value) ? value : filterValueDefault[key].value;
        }

        const setBaseModel = (value) => {
            if (!value || !filterValueDefault.baseModels.options.includes(value)) {
                filtersObject.baseModels = filterValueDefault.baseModels.value;
                return filtersObject.baseModels;
            }
            filtersObject.baseModels = collapseTurbo && collapsedModels[value] ? collapsedModels[value].join(',') : value;
            return filtersObject.baseModels;
        };

        const setValueList = (key, value) => {
            filtersObject[key] = value && filterValueDefault[key].options.includes(value) ? value : filterValueDefault[key].value;
            return filtersObject[key];
        };
        const getValueList = (key) => {
            const rawValue = filtersObject[key];
            const value =  typeof rawValue === 'string' && rawValue.includes(',') ? rawValue.split(',')[0].trim() : rawValue;
            return value;
        };

        const list = [
            { type: 'dropdown',
                items: [
                    groupImagesByPost ? { type: 'boolean',
                        key: 'groupImagesByPost',
                        label: window.languagePack?.text?.group_posts ?? 'Group posts'
                    } : null,
                    groupImagesByPost && DEVMODE ? { type: 'boolean',
                        key: 'sortImagesInPost',
                        label: window.languagePack?.text?.sortImagesInPost ?? 'Sort images in posts'
                    } : null,
                    { type: 'boolean',
                        key: 'hideImagesWithoutPositivePrompt',
                        label: window.languagePack?.text?.hideWithoutPositivePrompt ?? 'Hide without positive prompt'
                    },
                    { type: 'boolean',
                        key: 'hideImagesWithoutNegativePrompt',
                        label: window.languagePack?.text?.hideWithoutNegativePrompt ?? 'Hide without negative prompt'
                    },
                    hideImagesWithoutResources ? { type: 'boolean',
                        key: 'hideImagesWithoutResources',
                        label: window.languagePack?.text?.hideImagesWithoutResources ?? 'Hide without resources'
                    } : null
                ]
            },
            baseModels ? { type: 'list',
                key: 'baseModels',
                id: 'baseModels',
                label: window.languagePack?.text?.model ?? 'Model',
                options: filterValueDefault.baseModels.options,
                labels: this.#listFilters.genLabels(filterValueDefault.baseModels.options, 'modelLabels', this.#models.labels),
                badges: modelsBadges,
                tags: modelsTags,
                setValue: newValue => setBaseModel(newValue),
                getValue: () => getValueList('baseModels'),
            } : null,
            types ? { type: 'list',
                key: 'types',
                label: window.languagePack?.text?.imageType ?? 'Type',
                options: filterValueDefault.types.options,
                labels: this.#listFilters.genLabels(filterValueDefault.types.options, 'imageTypeOptions'),
                setValue: newValue => setValueList('types', newValue),
                getValue: () => getValueList('types'),
            } : null,
            { type: 'list',
                key: 'sort',
                label: window.languagePack?.text?.sort ?? 'Sort',
                options: filterValueDefault.sort.options,
                setValue: newValue => setValueList('sort', newValue),
                getValue: () => getValueList('sort'),
                labels: this.#listFilters.genLabels(filterValueDefault.sort.options, 'sortOptions')
            },
            period ? { type: 'list',
                key: 'period',
                label: window.languagePack?.text?.period ?? 'Period',
                options: filterValueDefault.period.options,
                setValue: newValue => setValueList('period', newValue),
                getValue: () => getValueList('period'),
                labels: this.#listFilters.genLabels(filterValueDefault.period.options, 'periodOptions')
            } : null
        ];

        return {
            filtersObject,
            element: this.#genFilters(list, onAnyChange)
        };
    }

    static #genModelsListFilters(onAnyChange, startValues, options = {}) {
        const { period = true, types = true, checkpointType = true, baseModels = true } = options;
        const modelBadges = { image: 'image', video: 'movie', audio: 'music', edit: 'edit', closed: 'lock' };
        const modelBadgesOrder = [ 'closed', 'edit', 'image', 'video', 'audio' ];
        const hideUnpopular = SETTINGS.hideUnpopularModels;
        const hideClosed = SETTINGS.hideClosedModels;
        const collapseTurbo = SETTINGS.collapseTurbo;
        const hideSet = hideUnpopular ? new Set(CONFIG.filters.unpopularModels) : null;
        const modelsTags = this.#models.tags;
        const collapsedModels = this.#models.collapse;
        const collapseHideList = this.#models.collapseHideList;

        const filterValueDefault = {
            baseModels: {
                value: 'All',
                options: [
                    'All',
                    ...this.#models.options.filter(m => {
                        if (hideSet?.has(m)) return false;
                        if (hideClosed && modelsTags[m]?.includes('closed')) return false;
                        if (collapseTurbo && collapseHideList.has(m)) return false;
                        return true;
                    })
                ]
            },
            types: {
                value: 'Checkpoint',
                options: [ 'All', ...this.#types.options]
            },
            checkpointType: {
                value: 'All',
                options: this.#listFilters.checkpointTypes
            },
            sort: {
                value: 'Highest Rated',
                options: this.#listFilters.sortModels
            },
            period: {
                value: 'Month',
                options: this.#listFilters.periodOptions
            }
        };

        const modelsOptions = filterValueDefault.baseModels.options;
        const modelsBadges = {};
        for (const model of modelsOptions) {
            const tags = modelsTags[model];
            const badges = [];

            if (tags) {
                for (const tag of modelBadgesOrder) {
                    if (tags.includes(tag)) {
                        badges.push({ type: 'icon', icon: modelBadges[tag], value: tag });
                    }
                }
            }

            modelsBadges[model] = badges;
        }

        // Prepare filter object
        const filtersObject = {};
        for (const key in filterValueDefault) {
            const rawValue = startValues?.[key];
            const value =  typeof rawValue === 'string' && rawValue.includes(',') ? rawValue.split(',')[0].trim() : rawValue;
            filtersObject[key] = value && filterValueDefault[key].options.includes(value) ? value : filterValueDefault[key].value;
        }

        const setBaseModel = (value) => {
            if (!value || !filterValueDefault.baseModels.options.includes(value)) {
                filtersObject.baseModels = filterValueDefault.baseModels.value;
                return filtersObject.baseModels;
            }
            filtersObject.baseModels = collapseTurbo && collapsedModels[value] ? collapsedModels[value].join(',') : value;
            return filtersObject.baseModels;
        };

        const setValueList = (key, value) => {
            filtersObject[key] = value && filterValueDefault[key].options.includes(value) ? value : filterValueDefault[key].value;
            return filtersObject[key];
        };
        const getValueList = (key) => {
            const rawValue = filtersObject[key];
            const value =  typeof rawValue === 'string' && rawValue.includes(',') ? rawValue.split(',')[0].trim() : rawValue;
            return value;
        };

        const list = [
            { type: 'dropdown',
                items: [
                    { type: 'boolean',
                        key: 'showCurrentModelVersionStats',
                        label: window.languagePack?.text?.stats_from_version ?? 'Statistics for this version'
                    },
                    { type: 'boolean',
                        key: 'hideEarlyAccess',
                        label: window.languagePack?.text?.hideEarlyAccess ?? 'Hide Early Access'
                    }
                ]
            },
            baseModels ? { type: 'list',
                key: 'baseModels',
                id: 'baseModels',
                label: window.languagePack?.text?.model ?? 'Model',
                options: filterValueDefault.baseModels.options,
                labels: this.#listFilters.genLabels(filterValueDefault.baseModels.options, 'modelLabels', this.#models.labels),
                badges: modelsBadges,
                tags: modelsTags,
                setValue: newValue => setBaseModel(newValue),
                getValue: () => getValueList('baseModels'),
            } : null,
            types ? { type: 'list',
                key: 'types',
                label: window.languagePack?.text?.type ?? 'Type',
                options: filterValueDefault.types.options,
                setValue: newValue => setValueList('types', newValue),
                getValue: () => getValueList('types'),
                labels: this.#listFilters.genLabels(filterValueDefault.types.options, 'typeOptions', this.#types.labels)
            } : null,
            checkpointType ? { type: 'list',
                key: 'checkpointType',
                label: window.languagePack?.text?.origin ?? 'Origin',
                options: filterValueDefault.checkpointType.options,
                setValue: newValue => setValueList('checkpointType', newValue),
                getValue: () => getValueList('checkpointType'),
                labels: this.#listFilters.genLabels(filterValueDefault.checkpointType.options, 'checkpointTypeOptions')
            } : null,
            { type: 'list',
                key: 'sort',
                label: window.languagePack?.text?.sort ?? 'Sort',
                options: filterValueDefault.sort.options,
                setValue: newValue => setValueList('sort', newValue),
                getValue: () => getValueList('sort'),
                labels: this.#listFilters.genLabels(filterValueDefault.sort.options, 'sortOptions')
            },
            period ? { type: 'list',
                key: 'period',
                label: window.languagePack?.text?.period ?? 'Period',
                options: filterValueDefault.period.options,
                setValue: newValue => setValueList('period', newValue),
                getValue: () => getValueList('period'),
                labels: this.#listFilters.genLabels(filterValueDefault.period.options, 'periodOptions')
            } : null
        ];
        return {
            filtersObject,
            element: this.#genFilters(list, onAnyChange)
        };
    }

    static #genFilters(list, onAnyChange) {
        const filterWrap = createElement('div', { class: 'list-filters' });

        for (const rule of list) {
            if (!rule) continue;

            if (rule.type === 'dropdown') {
                const { container } = this.#genDropdownFilter(filterWrap);

                for (const item of rule.items ?? []) {
                    if (!item) continue;
                    if (item.type !== 'boolean') continue;

                    const boolean = this.#genBoolean({
                        value: SETTINGS[item.key],
                        label: item.label,
                        onchange: ({ newValue }) => {
                            SETTINGS[item.key] = newValue;
                            onAnyChange?.(item.key, newValue);
                        }
                    });

                    boolean.element.classList.add('list-filter');
                    container.appendChild(boolean.element);
                }

                continue;
            }

            if (rule.type === 'list') {
                const value = rule.getValue ? rule.getValue() : SETTINGS[rule.key];

                const listEl = this.#genList({
                    id: rule.id || '',
                    label: rule.label,
                    options: rule.options,
                    labels: rule.labels,
                    tags: rule.tags,
                    badges: rule.badges,
                    value,
                    onchange: ({ newValue }) => {
                        if (rule.setValue) {
                            const editedValue = rule.setValue(newValue);
                            if (editedValue) newValue = editedValue;
                        } else SETTINGS[rule.key] = newValue;
                        onAnyChange?.(rule.key, newValue);
                    }
                });

                listEl.element.classList.add('list-filter');
                filterWrap.appendChild(listEl.element);
            }
        }

        return filterWrap;
    }

    static #genScrollToTopButton() {
        const button = createElement('button', { class: 'scroll-page-to-top' });
        button.appendChild(getIcon('arrow_up_alt'));
        button.addEventListener('click', e => {
            let scrollTop = 0;

            if (e.altKey) {
                scrollTop = document.getElementById('images-list')?.offsetTop;
                scrollTop = Math.max(scrollTop - 200, 0);
            }

            if (scrollTop > 0 && Math.abs(document.documentElement.scrollTop - scrollTop) < 100) scrollTop = 0;

            document.documentElement.scrollTo({ top: scrollTop, behavior: 'smooth' });
        }, { passive: true });
        return button;
    }

    static #isAppEmpty() {
        return !this.appElement.textContent.trim();
    }

    // TODO: not boring loading indicator
    static genLoadingIndicator() {
        const indicator = createElement('div', { class: 'media-loading-indicator' });
        return indicator;
    }

    static #genErrorPage(error) {
        if (error.message) error = error.message;

        const errorImageDefault = 'src/icons/error.png';
        const errorsImagesDictionary = {
            'HTTP 500': 'src/icons/500.png',
            'HTTP 404': 'src/icons/404.png',
            'Model not found': 'src/icons/404.png',
            'No Meta': 'src/icons/404.png',
            'HTTP 401': 'src/icons/403.png',
            'HTTP 403': 'src/icons/403.png'
        };

        let imgSrc;
        if (error.startsWith('No model with id')) imgSrc = errorsImagesDictionary['HTTP 404'];
        else if (error.startsWith('CLUSTERDOWN')) imgSrc = errorsImagesDictionary['HTTP 500'];
        else imgSrc = errorsImagesDictionary[error] || errorImageDefault;

        const errorPage = createElement('div', { class: 'error-block' });
        insertElement('img', errorPage, { class: 'error-image', alt: error, src: imgSrc });
        insertElement('h2', errorPage, { class: 'error-text' }, `${window.languagePack?.errors?.error ?? 'Error'}: ${error}`);

        return errorPage;
    }

    static #genDropdownFilter(parent) {
        const button = insertElement('button', parent, { class: 'list-filter list-filter-dropdown closed' });
        button.appendChild(getIcon('filter'));
        const container = insertElement('div', button, { class: 'list-filter-dropdown-container' });
        let isClosed = true, fromClick = false;

        const open = () => {
            if (!isClosed) return;
            isClosed = false;
            button.classList.remove('closed');

            const offsetRight = button.offsetParent.offsetWidth - (button.offsetLeft + button.offsetWidth);
            const width = container.offsetWidth;
            const targetOffsetRight = offsetRight + button.offsetWidth * .5 - width * .5;
            const windowWidth = window.innerWidth;
            const aviableOffsetRight = targetOffsetRight < 0 ? 16 : targetOffsetRight + width >= windowWidth ? windowWidth - width - 16 : targetOffsetRight;
            const offsetX = aviableOffsetRight - targetOffsetRight;

            container.style.top = `${button.offsetTop + button.offsetHeight + 8}px`;
            container.style.right = `${aviableOffsetRight}px`;
            container.style.setProperty('--offsetX', `${offsetX}px`);

            button.focus({ preventScroll: true });
        };

        const close = () => {
            if (isClosed) return;
            isClosed = true;
            fromClick = false;
            button.classList.add('closed');
        };

        button.addEventListener('pointerdown', e => {
            if (e.target.closest('.list-filter-dropdown-container')) return;
            if (isClosed) fromClick = true;
        });

        button.addEventListener('click', e => {
            if (fromClick) {
                fromClick = false;
                if (!isClosed) return;
            }
            if (e.target.closest('.list-filter-dropdown-container')) return;
            isClosed ? open() : close();
        });

        button.addEventListener('focusin', () => {
            open();
        });

        button.addEventListener('focusout', e => {
            const relatedTarget = e.relatedTarget;
            if (relatedTarget && button.contains(relatedTarget)) return;
            close();
        });

        button.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                e.stopPropagation();
                close();
                button.focus({ preventScroll: true });
            }
        });

        return { button, container };
    }

    static #genBoolean({ onchange, value, label }) {
        const element = createElement('button', { class: 'config config-boolean' });
        let currentValue = value;

        if (label) insertElement('label', element, { class: 'switch-label' }, label);
        const switchButton = insertElement('div', element, { class: `switch switch-value-${currentValue ? 'true' : 'false'}` });
        insertElement('div', switchButton, { class: 'switch-background' });
        insertElement('div', switchButton, { class: 'switch-button' });

        const setValue = newValue => {
            if (currentValue === newValue) return;
            onchange({ oldValue: currentValue, newValue });
            currentValue = newValue;
            switchButton.classList.toggle('switch-value-true', currentValue);
            switchButton.classList.toggle('switch-value-false', !currentValue);
        };

        element.addEventListener('click', () => setValue(!currentValue), { passive: true });

        return { element, setValue };
    }

    static #genList({ onchange, value, options, labels = {}, tags = {}, badges = {}, label = '', id = '' }) {
        const element = createElement('div', { class: 'config config-list' });
        if (id) element.setAttribute('data-id', id);
        let currentValue = value;
        const list = {};
        const listElements = {};
        options.forEach(key => list[key] = labels[key] ?? key);
        let listVisible = false, focusIndex = 0, displayedList = [], isClicking = false;

        const selectedOptionElement = insertElement('div', element, { class: 'list-selected' }, label ? `${label} ` : '');
        const searchInput = insertElement('input', element, { type: 'text', class: 'list-search hidden' });
        const selectedOptionTitle = insertElement('span', selectedOptionElement, undefined, list[currentValue] ?? currentValue);
        selectedOptionElement.appendChild(getIcon('arrow_down'));
        const optionsListElement = insertElement('div', element, { class: 'list-options', tabindex: -1 });
        const normalizeTag = str => {
            let s = str.toLowerCase();
            // Tags generally don't have these symbols, it's just insurance
            if (s.includes(' ')) s = s.replaceAll(' ', '_');
            if (s.includes('|')) s = s.replaceAll('|', '_');
            if (s.includes('-')) s = s.replaceAll('-', '_');
            return s;
        };

        let lazyOptionsGenerator = () => {
            lazyOptionsGenerator = null;

            options.forEach((key, index) => {
                const element = insertElement('div', optionsListElement, { class: 'list-option', 'data-option': key });
                const span = insertElement('span', element, undefined, list[key]);
                const optionBadges = badges[key];
                if (optionBadges && optionBadges.length > 0) {
                    const wrap = insertElement('div', element, { class: 'badges' });
                    optionBadges.forEach(badge => {
                        const el = createElement('div', { class: 'badge' });
                        if (badge.type === 'icon' && badge.icon) el.appendChild(getIcon(badge.icon));
                        else if (badge.type === 'element' && badge.element instanceof HTMLElement) el.appendChild(badge.element);
                        else if (badge.type === 'text' && typeof badge.text === 'string') el.textContent = text;
                        else return;
                        if (badge.value) {
                            const vRaw = String(badge.value);
                            const v = vRaw.includes(' ') ? vRaw.replaceAll(' ', '_') : vRaw;
                            el.classList.add('badge-with-value', `badge-value-${v}`);
                        }
                        wrap.appendChild(el);
                    });
                }
                const text = list[key] || '';
                const optionTags = [ text, key, ...(tags[key] || []) ];
                const tagLabels = {};
                const searchTags = [];
                optionTags.forEach(label => {
                    const tag = normalizeTag(label);
                    tagLabels[tag] = label;
                    searchTags.push(tag);
                });
                const searchText = searchTags.join('||');
                listElements[key] = { element, index, span, text, tagLabels, searchTags, searchText };
            });
            focusIndex = listElements[currentValue]?.index ?? -1;
            listElements[currentValue]?.element.classList.add('option-selected');
        };

        const searchForText = (q = '') => {
            q = normalizeTag(q);
            searchInput.classList.toggle('hidden', !q);
            const currentIndex = listElements[displayedList[focusIndex]]?.index ?? null;
            if (q) {
                displayedList = Object.keys(listElements).filter(key => {
                    const item = listElements[key];
                    const index = item.searchText.indexOf(q);
                    if (index === -1) {
                        item.element.classList.add('option-hidden');
                        return false;
                    }

                    if (index < item.text.length) {
                        item.span.textContent = '';
                        const text = item.text;
                        const startText = text.substring(0, index);
                        if (startText) item.span.appendChild(document.createTextNode(startText));
                        const postText = text.substring(index + q.length);
                        insertElement('mark', item.span, undefined, text.substring(index, index + q.length));
                        if (postText) item.span.appendChild(document.createTextNode(postText));
                        item.element.classList.remove('option-hidden');
                        return true;
                    }

                    const matchedTag = item.searchTags.find(t => t.startsWith(q));
                    if (!matchedTag) {
                        item.element.classList.add('option-hidden');
                        return false;
                    }

                    item.span.textContent = item.text;
                    insertElement('div', item.span, { class: 'list-tag' }, item.tagLabels[matchedTag]);

                    item.element.classList.remove('option-hidden');
                    return true;
                });
            }
            else {
                displayedList = Object.keys(listElements);
                optionsListElement.querySelectorAll('.list-option.option-hidden').forEach(el => el.classList.remove('option-hidden'));
                displayedList.forEach(key => {
                    listElements[key].span.textContent = list[key];
                });
            }

            searchInput.classList.toggle('error-text', displayedList.length === 0);

            focusIndex = displayedList.indexOf(currentValue);
            if (focusIndex < 0) focusIndex = 0;
            if (currentIndex !== null && currentIndex !== listElements[displayedList[focusIndex]]?.index) setFakeFocus();
        };
        let pendingSearchText = '', pendingSearchFrame = null;
        const searchForTextInFrame = (q = '') => {
            pendingSearchText = q;

            if (pendingSearchFrame) return;

            pendingSearchFrame = requestAnimationFrame(() => {
                pendingSearchFrame = null;
                searchForText(pendingSearchText);
                pendingSearchText = '';
            });
        };
        const scrollToOption = option => optionsListElement.scrollTo({ top: option.offsetTop - optionsListElement.offsetHeight * .5 + option.offsetHeight * .5 });
        const setFakeFocus = () => {
            const key = displayedList[focusIndex];
            if (listElements[key]) scrollToOption(listElements[key].element);
            optionsListElement.querySelector('.option-focus')?.classList.remove('option-focus');
            listElements[key]?.element.classList.add('option-focus');
        };
        const onfocus = e => {
            if (listVisible) return;

            if (lazyOptionsGenerator) lazyOptionsGenerator();

            element.classList.add('list-visible');
            if (!isClicking) selectedOptionElement.classList.add('keyboard-focus');
            searchInput.value = '';
            optionsListElement.querySelector('.option-focus')?.classList.remove('option-focus');
            searchForText();
            if (listElements[currentValue]) scrollToOption(listElements[currentValue].element);
            listVisible = true;
            isClicking = false;
        };
        const onfocusout = e => {
            if (!listVisible) return;
            element.classList.remove('list-visible');
            selectedOptionElement.classList.remove('keyboard-focus');
            searchInput.classList.add('hidden');
            listVisible = false;
            isClicking = false;
        };
        const onkeydown = e => {
            if (e.code === 'ArrowDown') {
                e.preventDefault();
                focusIndex = (focusIndex + 1) % displayedList.length;
                setFakeFocus();
            } else if (e.code === 'ArrowUp') {
                e.preventDefault();
                focusIndex = focusIndex > 0 ? (focusIndex - 1) % displayedList.length : displayedList.length - 1;
                setFakeFocus();
            } else if (e.code === 'Enter') {
                e.preventDefault();
                const key = displayedList[focusIndex];
                if (listElements[key]) {
                    setValue(displayedList[focusIndex]);
                    searchInput.blur();
                    onfocusout(e);
                }
            } else if (e.code === 'Escape') {
                searchInput.blur();
                onfocusout(e);
            }
        };
        const oninput = () => searchForTextInFrame(searchInput.value);
        const onclick = e => {
            const key = e.target.closest('.list-option[data-option]')?.getAttribute('data-option');
            if (key) {
                setValue(key);
                searchInput.blur();
                onfocusout(e);
            }
        };
        const oppointerdown = e => {
            e.preventDefault();
        };

        const setValue = newValue => {
            if (currentValue === newValue) return;

            if (lazyOptionsGenerator) lazyOptionsGenerator();

            onchange({ oldValue: currentValue, newValue });
            listElements[currentValue]?.element.classList.remove('option-selected');
            listElements[newValue]?.element.classList.add('option-selected');
            currentValue = newValue;
            selectedOptionTitle.textContent = list[newValue] ?? newValue;
        };

        searchInput.addEventListener('focus', onfocus);
        searchInput.addEventListener('focusout', onfocusout);
        searchInput.addEventListener('keydown', onkeydown);
        searchInput.addEventListener('input', oninput);
        element.addEventListener('pointerdown', oppointerdown); // Disable focus loss before click event when mouse is pressed
        optionsListElement.addEventListener('click', onclick);
        selectedOptionElement.addEventListener('click', () => {
            isClicking = true;
            if (listVisible) searchInput.blur();
            else searchInput.focus();
        });

        return { element, setValue };
    }

    static #genStringInput({ onchange, value = '', placeholder = 'string', maxlength = null, multiline = false }) {
        const element = createElement('div', { class: 'config config-string' });
        let currentValue = value;

        const inputElement = multiline
            ? insertElement('textarea', element, { class: 'string-input textarea-input', placeholder })
            : insertElement('input', element, { type: 'text', class: 'string-input', placeholder });

        const invisibleString = multiline ? null : insertElement('div', element, { class: 'invisible-string string-input' });

        if (maxlength) inputElement.setAttribute('maxlength', maxlength);
        inputElement.value = currentValue;
        if (invisibleString) invisibleString.textContent = currentValue;

        const setValue = newValue => {
            if (currentValue === newValue) return;
            onchange({ oldValue: currentValue, newValue });
            currentValue = newValue;
            if (invisibleString) invisibleString.textContent = currentValue;
        };

        const oninput = () => {
            if (maxlength && inputElement.value.length > maxlength) inputElement.value = currentValue;
            else setValue(inputElement.value);
        };

        inputElement.addEventListener('input', oninput, { passive: true });
        inputElement.addEventListener('change', oninput, { passive: true });

        return { element, setValue };
    }

    static #getActiveFilters(target) {
        // skip filtering if all disabled
        if (SETTINGS.blackListTagIds.length === 0 && !SETTINGS.hideFurry && !SETTINGS.hideExtreme && !SETTINGS.hideGay) return [];

        const regexHasOperators =  /[\+\-\|\&\?]/;
        const normalizeTagId = id => regexHasOperators.test(id) ? id : `+${id}`;

        const blackListTagIds = SETTINGS.blackListTagIds.map(id => normalizeTagId(id));
        if (SETTINGS.hideFurry) {
            for (const rule of CONFIG.filters.tagBlacklistPresets.hideFurry) blackListTagIds.push(normalizeTagId(rule));
        }
        if (SETTINGS.hideExtreme) {
            for (const rule of CONFIG.filters.tagBlacklistPresets.hideExtreme) blackListTagIds.push(normalizeTagId(rule));
        }
        if (SETTINGS.hideGay) {
            for (const rule of CONFIG.filters.tagBlacklistPresets.hideGay) blackListTagIds.push(normalizeTagId(rule));
        }

        switch (target) {
            case 'images':
                return [
                    { key: 'tagIds', conditions: blackListTagIds, type: 'number' },
                    SETTINGS.hideGay ? { key: 'tagIds', conditions: CONFIG.filters.tagBlacklistPresets.hideGay_nsfw, type: 'number', shouldApply: item => item.nsfwLevel >= 2 } : null,
                    SETTINGS.blackListTags.length ? { key: 'tags', innerKey: 'name', conditions: SETTINGS.blackListTags.map(tag => normalizeTagId(tag)) } : null,
                ];

            case 'models':
                return [
                    { key: 'tagIds', conditions: blackListTagIds, type: 'number' },
                    SETTINGS.blackListTags.length ? { key: 'tags', innerKey: 'name', conditions: SETTINGS.blackListTags.map(tag => normalizeTagId(tag)) } : null,
                    // { key: 'modelVersions.0.images.0.tagIds', conditions: blackListTagIds, type: 'number' } // filtered in separated pass for images
                ]

            case 'articles':
                return [
                    { key: 'tagIds', conditions: blackListTagIds, type: 'number' },
                    { key: 'coverImage.tagIds', conditions: blackListTagIds, type: 'number' },
                    SETTINGS.hideGay ? { key: 'coverImage.tagIds', conditions: CONFIG.filters.tagBlacklistPresets.hideGay_nsfw, type: 'number', shouldApply: item => item.coverImage?.nsfwLevel >= 2 } : null,
                    SETTINGS.blackListTags ? { key: 'tags', innerKey: 'name', conditions: SETTINGS.blackListTags.map(tag => normalizeTagId(tag)) } : null,
                ];

            default: return [];
        }
    }

    static #getNearestServerSize(size) {
        // The server can return any requested height and only limits the width to a set of values
        // Anything above 2200 width is returned by the server at the requested width
        const serverWidths = [ 96, 320, 450, 512, 800, 1200, 1600, 2200 ];
        return serverWidths[Math.min((serverWidths.findLastIndex(s => size > s) + 1), serverWidths.length - 1)];
    }

    static #convertNSFWLevelToString(nsfwLevel) {
        return this.#nsfwLevels.string[nsfwLevel] ?? this.#nsfwLevels.sort.find(lvl => lvl.minLevel <= nsfwLevel)?.string ?? 'true';
    }

    static #clenaModelName(rawModelName, type = '') {
        return ModelNameCleaner.clean(rawModelName, type);
    }

    // 10000 - 10**4 - precision 4
    static #round(v) {
        return Math.round(v * 10000) / 10000;
    }

    static #onCardRemoved(card, item, preventRemoveItemsFromDOM) {
        const video = card.querySelector('.autoplay-observed');
        if (video) disableAutoPlayOnVisible(video);

        const inVIewportObserved = card.querySelector('.inviewport-observed');
        if (inVIewportObserved) onTargetInViewportClearTarget(inVIewportObserved);

        // Stop loading image if not loaded
        // const img = card.querySelector('img.media-element[src]');
        // if (img && !img.naturalWidth) img.src = '';

        if (preventRemoveItemsFromDOM) return;

        // Reuse user profile images
        const userBlockImage = card.querySelector('.user-info img[src]:not([data-original-active])');
        if (userBlockImage) {
            userBlockImage.remove();
            this.#cachedUserImages.get(userBlockImage.getAttribute('src')).add(userBlockImage);
        }
    }

    static #prepareTitle(input) {
        const SEPARATOR = '•';
        const ESCAPED_SEP = '·';
        const list = Array.isArray(input) ? input : [input];
        const cleanedParts = [];

        for (let i = 0; i < list.length; i++) {
            const part = list[i];
            if (!part) continue;

            const cleaned = part.replace(this.#regex.emojiRegex, '').replaceAll(SEPARATOR, ESCAPED_SEP).trim();
            if (cleaned) cleanedParts.push(cleaned);
        }

        return cleanedParts.length > 0 ? `${cleanedParts.join(` ${SEPARATOR} `)} ${SEPARATOR} ${CONFIG.title}` : CONFIG.title;
    }

    static #setTitle(input) {
        document.title = this.#prepareTitle(input);
    }

    static markVideoMediaAsBad(url) {
        this.#cache.badPosters.add(url);
    }

    static #saveStateTimer = null;
    static #saveStateRequestTime = null;
    static #saveStateRequestId = null;
    static #saveStateThrottle() {
        const DELAY = 500;

        this.#saveStateRequestTime = Date.now();
        this.#saveStateRequestId = this.#state.id;

        if (this.#saveStateTimer) return;

        const check = () => {
            const now = Date.now();
            const timePassed = now - this.#saveStateRequestTime;

            if (timePassed < DELAY) {
                this.#saveStateTimer = setTimeout(check, DELAY - timePassed);
            } else {
                if (this.#saveStateRequestId === this.#state.id) this.saveState();
                this.#saveStateTimer = null;
            }
        };

        this.#saveStateTimer = setTimeout(check, DELAY);
    }

    static #isSavePending = false;
    static #scheduleSaveState() {
        if (this.#isSavePending) return;
        this.#isSavePending = true;

        queueMicrotask(() => {
            this.saveState();
            this.#isSavePending = false;
        });
    }

    static setState(updater) {
        if (typeof updater === 'function') updater(this.#state);
        else Object.assign(this.#state, updater);

        this.#scheduleSaveState();
    }

    static saveState() {
        history.replaceState(this.state, '', this.#page);
    }

    static #setURLFilter(filterKey, filterValue) {
        const page = this.#page || '#home';

        const [ pageId, paramString ] = page.split('?') ?? [];

        const searchParams = new URLSearchParams(paramString || '');
        searchParams.set(filterKey, filterValue);

        this.#page = `${pageId}?${searchParams.toString()}`;
        this.saveState();
    }

    static navigate({ hash = '#home', title = '', historyMode = 'push' }) {
        if (!hash || hash[0] !== '#') hash = '#home';

        if (title) this.#setTitle(title);

        const newState = { id: Date.now() };

        if (historyMode === 'replace') {
            history.replaceState(newState, '', hash);
            this.#page = hash;
            this.gotoPage(hash, newState);
            return;
        }

        this.saveState();

        if (hash !== location.hash) history.pushState(newState, '', hash);
        this.gotoPage(hash, newState);
    }

    static #log(...args) {
        if (SETTINGS.showLogs) console.log(...args);
    }

    static onScroll(scrollTop = null) {
        if (scrollTop === null) scrollTop = document.documentElement.scrollTop;
        this.#state.scrollTop = scrollTop;

        const scrollReadResults = [];
        for (const item of this.#activeVirtualScroll) {
            const readResult = item.readScroll?.({ scrollTop }) ?? { scrollTop };
            scrollReadResults.push([item, readResult]);
            this.#state[`scrollTopRelative-${item.id}`] = (readResult?.scrollTopRelative ?? readResult) || 0;
        }

        for (const [item, readResult] of scrollReadResults) {
            item.onScroll?.(readResult);
        }

        // When navigating through history, it is not possible to save the state before navigation
        this.#saveStateThrottle();
    }

    static onScrollFromNavigation(state = {}) {
        const scrollTop = state.scrollTop || 0;

        // The scroller may attempt to restore scrolling to its original target, taking into account possible window resizing
        const scrollDeltaMax = this.#activeVirtualScroll.map(item => {
            const scrollTopRelative = state[`scrollTopRelative-${item.id}`];
            const virtualScrollState = state[`virtualScrollState-${item.id}`] || {};
            if (item.restoreState instanceof Function) item.restoreState(virtualScrollState);
            const scrollTopRelativeNew = item.onScroll({ scrollTop, scrollTopRelative, ...virtualScrollState }) ?? scrollTopRelative;
            const delta = scrollTopRelativeNew - scrollTopRelative;
            return Math.abs(delta) > 10 ? delta : 0;
        }).sort((a, b) => a - b)[0];

        if (document.documentElement.scrollTop !== scrollTop + scrollDeltaMax) {
            document.documentElement.scrollTo({ top: scrollTop + scrollDeltaMax, behavior: 'instant' });
        }
    }

    static onResize() {
        this.windowWidth = window.innerWidth;
        this.windowHeight = window.innerHeight;
        this.#devicePixelRatio = Math.round(window.devicePixelRatio * 100) / 100;

        if (this.windowWidth < 950) CONFIG.appearance = {...CONFIG.appearance_small};
        else CONFIG.appearance = {...CONFIG.appearance_normal};

        if (this.windowWidth < 600) {
            const stretchCard = cardInfo => {
                cardInfo = {...cardInfo};

                const ratio = cardInfo.height ? cardInfo.width / cardInfo.height : null;
                if (this.windowWidth < cardInfo.width * 2 + cardInfo.gap) {
                    cardInfo.width = Math.floor((Math.max(this.windowWidth, 300) - cardInfo.gap * 2) / 50) * 50; // roughen to the nearest multiple of 50
                    if (ratio) cardInfo.height = cardInfo.width / ratio;
                }

                return cardInfo;
            };

            CONFIG.appearance.imageCard = stretchCard(CONFIG.appearance.imageCard);
            CONFIG.appearance.modelCard = stretchCard(CONFIG.appearance.modelCard);
        }

        const resizeReadResults = [];
        for (const item of this.#activeVirtualScroll) {
            resizeReadResults.push([ item, item.readResize?.() ?? {} ]);
        }

        for (const [item, readResult] of resizeReadResults) {
            item.onResize?.(readResult);
        }

        // When navigating through history, it is not possible to save the state before navigation
        this.#saveStateThrottle();
    }

    static onThemeChanged(isDark) {
        CONFIG.theme = isDark ? CONFIG.theme_dark : CONFIG.theme_light;
        document.documentElement.classList.remove(isDark ? 'theme-light' : 'theme-dark');
        document.documentElement.classList.add(isDark ? 'theme-dark' : 'theme-light');
    }

    static get state() {
        const stateCopy = copyThis(this.#state);
        // Get the state of all virtual scrolls
        for (const item of this.#activeVirtualScroll) {
            const virtualScrollState = item.virtualScroll.state || {};
            this.#state[`virtualScrollState-${item.id}`] = virtualScrollState;
            stateCopy[`virtualScrollState-${item.id}`] = copyThis(virtualScrollState);
        }

        return stateCopy;
    }


    static dev_checkEnums(enums = null) {
        if (!enums) {
            // Note: Access to fetch at 'https://civitai.com/api/v1/enums' from origin '...' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.
            console.log('[DEV]\n  1. Fetch "https://civitai.com/api/v1/enums"\n  2. Paste result as input to this function.');
            return;
        }

        if (typeof enums !== 'string' && typeof enums !== 'object') {
            console.log('[DEV] Enums must be a valid JSON or Object.');
            return;
        }

        if (typeof enums === 'string') {
            try {
                enums = JSON.parse(enums);
            } catch {
                console.log('[DEV] Enums must be a valid JSON or Object.');
                return;
            }
        }

        const modelType = enums.ModelType;
        const baseModel = enums.BaseModel;

        let isFullOk = true;
        const getDiff = (enumList, configList) => ({
            missingInConfig: enumList.filter(item => !configList.includes(item)),
            missingInEnum: configList.filter(item => !enumList.includes(item))
        });

        const typesDiff = getDiff(modelType, this.#types.options);
        const modelsDiff = getDiff(baseModel, this.#models.options);

        if (typesDiff.missingInConfig.length || typesDiff.missingInEnum.length) {
            console.log('[DEV] ModelType difference:', typesDiff);
            isFullOk = false;
        }

        if (modelsDiff.missingInConfig.length || modelsDiff.missingInEnum.length) {
            console.log('[DEV] BaseModel difference:', modelsDiff);
            isFullOk = false;
        }

        if (isFullOk) console.log('[DEV] Enums and Configs match.');
    }
}

// ==============================

const videPlaybackObservedElements = new Set();
const videPlaybackObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        const mediaContainer = entry.target;
        if (entry.isIntersecting) playVideo(mediaContainer, 'data-autoplay').catch(() => null);
        else pauseVideo(mediaContainer, 'data-autoplay');
    });
}, { threshold: .35 });

function enableAutoPlayOnVisible(mediaContainer) {
    if (videPlaybackObservedElements.has(mediaContainer)) return;
    mediaContainer.classList.add('autoplay-observed');
    videPlaybackObserver.observe(mediaContainer);
    videPlaybackObservedElements.add(mediaContainer);
}

function disableAutoPlayOnVisible(mediaContainer) {
    videPlaybackObserver.unobserve(mediaContainer);
    videPlaybackObservedElements.delete(mediaContainer);
    mediaContainer.classList.remove('autoplay-observed');
}

const onTargetInViewportCallbacks = new Map();
const onTargetInViewportObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            onTargetInViewportCallbacks.get(target)?.(target);
            onTargetInViewportClearTarget(target);
        }
    });
}, { threshold: 0.01, rootMargin: '400px 0px' });

function onTargetInViewport(target, callback) {
    target.classList.add('inviewport-observed');
    onTargetInViewportCallbacks.set(target, callback);
    onTargetInViewportObserver.observe(target);
}

function onTargetInViewportClearTarget(target) {
    onTargetInViewportObserver.unobserve(target);
    onTargetInViewportCallbacks.delete(target);
    target.classList.remove('inviewport-observed');
}

function onTargetInViewportClearAll() {
    for (const element of onTargetInViewportCallbacks.keys()) {
        onTargetInViewportClearTarget(element);
    }
}

function cleanupDetachedObservers() {
    for (const el of videPlaybackObservedElements) {
        if (!document.body.contains(el)) {
            disableAutoPlayOnVisible(el);
        }
    }

    for (const [el] of onTargetInViewportCallbacks) {
        if (!document.body.contains(el)) {
            onTargetInViewportClearTarget(el);
        }
    }
}


function sendMessageToSW(message, sw = navigator.serviceWorker?.controller) {
    return new Promise(resolve => {
        if (!sw) {
            resolve({ ok: false, error: new Error('No active Service Worker') });
            return;
        }

        const channel = new MessageChannel();
        let settled = false;

        channel.port1.onmessage = e => {
            if (settled) return;
            settled = true;

            const data = e?.data ?? {};
            if (data.ok) {
                resolve({ ok: true, response: data.response });
            } else {
                resolve({ ok: false, error: data.error });
            }
        };

        try {
            sw.postMessage(message, [channel.port2]);
        } catch (error) {
            console.error(error);
            resolve({ ok: false, error });
        }
    });
}

// Messages from SW
function onMessage(e) {
    if (!e.data || typeof e.data !== 'object' || Array.isArray(e.data)) return;

    const { action, data } = e.data;

    if (action === 'CACHE_UPDATED') {
        const origin = `${location.origin}${location.pathname}`;
        if (
            (data.url === origin || data.url === `${origin}index.html`)
            && sessionStorage.getItem('civitai-lite-viewer--versionChanged') !== 'true'
        ) {
            sessionStorage.setItem('civitai-lite-viewer--versionChanged', 'true');
            location.reload();
        }

        return;
    }

    // if (action === 'HAS_ANIMATED_VARIANT') {
    //     const img = document.querySelector(`img[src="${data.url}"]:not(.image-animated)`);
    //     if (img) img.classList.add('image-animated');

    //     return;
    // }

    if (action === 'video-on-image-request-critical') {
        processVideoOnImageRequest(data);
        return;
    }

    if (action === 'generate-video-poster') {
        processGenerateVideoPosterRequest(data);
        return;
    }
}

async function processGenerateVideoPosterRequest(data) {
    const { id, url } = data;
    try {
        const bitmap = await VideoPosterQueue.run({ url });
        navigator.serviceWorker.controller?.postMessage({
            action: 'video-poster-success',
            data: { id, bitmap }
        }, [bitmap]);
    } catch (error) {
        navigator.serviceWorker.controller?.postMessage({
            action: 'video-poster-error',
            data: {
                id,
                error: error.message
            }
        });
    }
}

async function processVideoOnImageRequest(data) {
    if (data.url) Controller.markVideoMediaAsBad(data.url);
}


const iconsCache = new Map();
function addIconToCache(name, original) {
    const iconName = original ? `__original--${name}` : name;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', `icon icon-${name}`);
    svg.setAttribute('aria-hidden', 'true');
    if (original) {
        svg.setAttribute('viewBox', '0 0 24 24');
        const symbol = document.getElementById(name)?.cloneNode(true);
        if (symbol instanceof SVGSymbolElement) {
            Array.from(symbol.children).forEach(node => svg.appendChild(node));
        }
        iconsCache.set(iconName, svg);
    } else {
        const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
        use.setAttribute('href', `#${name}`);
        svg.appendChild(use);
        iconsCache.set(iconName, svg);
    }
    return svg.cloneNode(true);
}
function getIcon(name, original = false) {
    const iconName = original ? `__original--${name}` : name;
    return iconsCache.get(iconName)?.cloneNode(true) ?? addIconToCache(name, original);
}

// Clean model names (by Gemini 4 Helium)
class ModelNameCleaner {
    // Ambiguous single words from enums: never strip standalone, only as part of full phrases
    static #AMBIGUOUS_SINGLE_WORDS = new Set([
        'lens', 'muse', 'mai', 'reve', 'odor', 'other', 'model', 'image', 'video', 'audio', 'music',
        'turbo', 'base', 'design', 'layer', 'nano', 'banana', 'gemini', 'omni', 'seed', 'standard',
        'upscaler', 'poses', 'detection', 'wildcards', 'negative', 'config', 'archive', 'data',
        'text', 'vision', 'encoder', 'pruned', 'diffusion', 'enhancement', 'training', 'workflow',
        'style', 'character', 'concept'
    ]);

    // Unambiguous single architecture tokens (including common Civitai abbreviations)
    static #CORE_ARCH_TOKENS = new Set([
        // SD / SDXL / Pony / Illustrious / NoobAI
        'sd', 'sd14', 'sd1.4', 'sd15', 'sd1.5', 'sd2', 'sd20', 'sd2.0', 'sd21', 'sd2.1',
        'sd3', 'sd35', 'sd3.5', 'sdxl', 'pdxl', 'xl', 'cnxl',
        'pony', 'ponyxl', 'il', 'ill', 'illu', 'ilxl', 'illustrious', 'illustriousxl',
        'noob', 'noobai', 'noobxl', 'nai', 'naixl', 'nai5', 'playground', 'cascade',
        'rouwei', 'ckxl', 'vpred', 'epred',
        // Flux
        'flux', 'flux1', 'flux.1', 'flux2', 'flux.2', 'flux3', 'flux.3',
        'f1', 'f1d', 'f1k', 'f1s', 'f2k', 'klein', 'klein4b', 'klein9b', 'flux3klein',
        // Modern image / video / 3D / audio bases
        'anima', 'anima2', 'ani', 'auraflow', 'boogu', 'chroma', 'cogvideox', 'ernie', 'fibo', 'grok',
        'happyhorse', 'happywan', 'hidream', 'hunyuan', 'hunyuan3d', 'ideogram', 'ideo', 'ideo4',
        'imagen4', 'kling', 'kolors', 'krea', 'krea2', 'krea3', 'kr2',
        'ltx', 'ltx2', 'ltx23', 'ltx25', 'ltxv', 'ltxv2', 'lumina', 'mageflow',
        'ming', 'minimax', 'h3', 'h3i', 'h3image', 'mochi', 'moss',
        'pixal3d', 'pixart', 'polygen', 'qwen', 'qwen2', 'qwen21', 'qw2', 'qw21', 'qw3', 'qwenvl',
        'qwenimage', 'seedance', 'seedream', 'sonilo', 'sora', 'svd', 'trellis.2', 'tripo',
        'veo', 'vidu', 'wan', 'wan21', 'wan22', 'wan25', 'wan27', 'wan30',
        'yue2', 'zimage', 'z-image', 'zimageturbo', 'zimagebase', 'zit', 'zib', 'zbase', 'zturbo', 'ace'
    ]);

    // Technical model types (safe to strip inside brackets/segments)
    static #MODEL_TYPE_TOKENS = new Set([
        'lora', 'lycoris', 'dora', 'locon', 'loha', 'hypernetwork', 'textualinversion',
        'aestheticgradient', 'controlnet', 'motionmodule', 'vae', 'textencoder', 'unet',
        'clipvision', 'comfyworkflows', 'workflows', 'visionlanguage', 'clip', 'llm', 'ckpt',
        'checkpoint', 'safetensors', 'weights'
    ]);

    // Modifier tokens allowed only alongside CORE_ARCH_TOKENS / MODEL_TYPE_TOKENS
    static #ARCH_MODIFIER_TOKENS = new Set([
        'image', 'video', 'audio', 'music', 'design', 'layer', 'turbo', 'base', 'klein',
        'dev', 'schnell', 'distilled', 'hyper', 'lightning', 'lcm', 'unclip', 'pro', 'lite', 'mini',
        'large', 'medium', 'small', 'xt', 'd', 's', 'k', 'a', 'e', 'o1', 'h3', 'q1',
        'fp8', 'fp16', 'bf16', 'int8', 'gguf', 'eps', 'vpred', 'v-pred', 'epred', 'e-pred',
        't2i', 'i2v', 't2v', 'i2i', 'ti2v', 'fl2v', '480p', '720p', '768',
        'inpainting', 'refiner', 'pix2pix', 'standard', 'for', 'and', 'compatible', 'support', 'ready',
        'ai', 'xl', 'ver', 'version', 'only', 'model', 'models', 'edit', 'sft'
    ]);

    // Full phrases from /api/v1/enums plus common unofficial aliases
    static #RAW_ENUM_PHRASES = [
        // ModelType
        'Checkpoint', 'TextualInversion', 'Hypernetwork', 'AestheticGradient', 'LORA', 'LoCon', 'DoRA',
        'Controlnet', 'MotionModule', 'VAE', 'TextEncoder', 'UNet', 'CLIPVision', 'Workflows',
        'ComfyWorkflows', 'VisionLanguage', 'CLIP', 'LLM',
        // ActiveBaseModel + BaseModel
        'Anima', 'Anima Turbo', 'Anima Base', 'Anima 2.9B', 'AuraFlow', 'Chroma', 'CogVideoX',
        'Ernie', 'Ernie Turbo', 'Flux.1 S', 'Flux.1 D', 'Flux.1 Krea', 'Flux.1 Kontext',
        'Flux.2 D', 'Flux 2 Klein', 'Flux.2 Klein 9B', 'Flux.2 Klein 9B-base',
        'Flux.2 Klein 4B', 'Flux.2 Klein 4B-base', 'Klein 4B', 'Klein 9B',
        'Flux.3', 'Flux.3 Klein', 'Flux.3 Klein-base', 'Flux 3 Video',
        'MOSS', 'MOSS Base', 'MOSS Image', 'MOSS Image Turbo', 'Fibo 2.0', 'Fibo 2.0 Turbo',
        'Grok', 'HappyHorse', 'HappyWan', 'HiDream', 'HiDream-O1', 'Hunyuan 1', 'Hunyuan Video',
        'Ideogram 4.0', 'Ideogram 4.5', 'Ideogram 4.6', 'Imagen4', 'Boogu', 'Boogu Turbo',
        'Illustrious', 'IllustriousXL', 'Illustrious-XL', 'ILXL',
        'Kolors', 'Krea 2', 'Krea 2 Turbo', 'Krea 3',
        'LTX', 'LTX 2', 'LTX 2.3', 'LTX 2.5', 'LTXV', 'LTXV2', 'LTXV 2.3', 'LTXV 2.5',
        'Lens Turbo', 'Lumina', 'MageFlow', 'MageFlow Turbo',
        'Mochi', 'Nano Banana', 'NoobAI', 'NoobAI-XL', 'Noob AI', 'NoobXL', 'Noob-XL',
        'OpenAI', 'PixArt a', 'PixArt E', 'Playground v2',
        'Pony', 'Pony V7', 'Pony XL', 'PonyXL', 'PDXL',
        'Qwen', 'Qwen 2', 'Qwen 2.1', 'Qwen 2.1 Image', 'Qwen 2.1 Turbo', 'Qwen 3', 'Qwen Image Edit',
        'Stable Cascade', 'SD 1.4', 'SD 1.5', 'SD 1.5 LCM', 'SD 1.5 Hyper',
        'SD 2.0', 'SD 2.0 768', 'SD 2.1', 'SD 2.1 768', 'SD 2.1 Unclip',
        'SD 3', 'SD 3.5', 'SD 3.5 Large', 'SD 3.5 Large Turbo', 'SD 3.5 Medium',
        'SDXL 0.9', 'SDXL 1.0', 'SDXL 1.0 LCM', 'SDXL Lightning', 'SDXL Hyper', 'SDXL Turbo', 'SDXL Distilled',
        'SDXL Anime',
        'Muse Image', 'Muse Video', 'Seedream', 'SVD', 'SVD XT', 'Sora 2', 'Veo 3', 'Gemini Omni',
        'Wan 2.1', 'Wan 2.2', 'Wan 2.5', 'Wan 2.7', 'Wan 3.0',
        'Wan Video', 'Wan Video 1.3B t2v', 'Wan Video 14B t2v', 'Wan Video 14B i2v 480p', 'Wan Video 14B i2v 720p',
        'Wan Video 2.2 TI2V-5B', 'Wan Video 2.2 I2V-A14B', 'Wan Video 2.2 T2V-A14B',
        'Wan Video 2.5 T2V', 'Wan Video 2.5 I2V', 'Wan Image 2.7', 'Wan Video 2.7', 'Wan Video 3.0',
        'ZImageTurbo', 'ZImageBase', 'Z-Image', 'Z-Image Turbo', 'Z-Image Base', 'ZIB',
        'Ming Image Design 0.1', 'Ming Image Design Layer 0.1',
        'Vidu Q1', 'MiniMax H3', 'MiniMax H3 Image', 'H3 Image', 'Kling', 'Seedance',
        'ACE Audio', 'MiniMax Music 3', 'YuE2', 'Sonilo', 'Seed Audio',
        'PolyGen', 'Tripo', 'Hunyuan3D', 'Pixal3D', 'Trellis.2',
        // Common unofficial aliases
        'SD15', 'SD35', 'IL', 'NAI', 'NAI-XL', 'NAIXL', 'Flux1', 'Flux2', 'F1D', 'F1S', 'LyCORIS'
    ];

    // Single source of truth for ASCII, CJK, fullwidth, and typographic brackets (all BMP)
    // ASCII '<' and '>' are intentionally excluded to avoid breaking arrows like "===>" or "<3"
    static #BRACKET_PAIRS = [
        ['(', ')'], ['[', ']'], ['{', '}'],
        ['（', '）'], ['［', '］'], ['｛', '｝'],
        ['【', '】'], ['〖', '〗'], ['〔', '〕'], ['〘', '〙'], ['〚', '〛'],
        ['「', '」'], ['『', '』'],
        ['《', '》'], ['〈', '〉'],
        ['«', '»'], ['‹', '›']
    ];

    // Model types whose trailing architecture/size tokens should be left untouched
    static #SKIP_TAIL_TYPES = new Set(['vae', 'upscaler', 'controlnet', 'workflows']);

    // Regex constants
    static #PARAM_SIZE_RE = /^(?:a?\d+(?:\.\d+)?b)(?:-base)?$/;
    // Rejects zero-padded codes like "01", "02" so suffixes like "NAI-01" are preserved
    static #VER_TOKEN_RE = /^(?:v?(?:[1-9]\d*|0)(?:\.\d+)*)$/;
    static #TOP_SEP_RE = /\s*(?:\|\||\/\/|\||｜|—|–|\s-\s)\s*/y;
    static #LIST_SEP_TOKEN_RE = /^(?:\+|&|\/\/|\/)$/;
    static #ORPHAN_BEFORE_LORA_RE = /(?:^|[\]\s])(?:character|expression|concept|style|outfit|clothing|background)$/i;
    static #MODE_ONLY_RE = /^(?:ref2va|fl2va|i2va|t2v|i2v|t2i|i2i|flf2v|svi\s*\d+(?:\.\d+)?|hybrid|turbo|distilled|long\s*video)$/i;
    static #UNDERSCORE_RE = /_+/g;
    static #WS_G_RE = /\s+/g;
    static #MULTI_WS_RE = /\s{2,}/g;
    static #TRIM_PUNCT_RE = /^[-:._]+|[-:._]+$/g;
    static #COMPACT_STRIP_RE = /[\s.\-/]+/g;
    static #TOKEN_COMPACT_STRIP_RE = /[.\-/]+/g;
    static #HYPHEN_SPLIT_RE = /-+/;
    static #ARCH_LIST_SPLIT_RE = /\s*(?:\/\/|\/|\||｜|,|&|\+)\s*/;
    static #TAIL_FOR_RE = /\s+for\s+(.+)$/i;
    static #TAIL_TYPE_RE = /\s+(?:lora|lycoris|dora|locon|loha)\s*$/i;
    static #DIFFUSION_RE = /\bdiffusion\b/i;
    static #VER_XL_RE = /^v\d+(?:\.\d+)?\s+xl$/i;
    static #PRE_PAR_RE = /^(.+?)\s+(for\s+)?([A-Za-z0-9.\-]+(?:\s+\d+(?:\.\d+)?)?)\s+(\([^()]+\))$/i;
    static #EDGE_SEP_RE = /^[\s\-|｜/:_]+|[\s\-|｜/:_]+$/g;

    // Derived lookup structures initialized once in the static block below
    static #ENUM_PHRASES = new Set();
    static #ENUM_COMPACT = new Set();
    static #ANY_CORE_TOKENS;
    static #OPEN_BRACKET_CODES;
    static #CLOSE_BRACKET_CODES;
    static #CLOSE_TO_OPEN_CODE;
    static #ALL_BRACKETS_RE;
    static #LEAD_ARCH_RE;

    static {
        const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

        ModelNameCleaner.#ANY_CORE_TOKENS = new Set([
            ...ModelNameCleaner.#CORE_ARCH_TOKENS,
            ...ModelNameCleaner.#MODEL_TYPE_TOKENS
        ]);

        const openCodes = new Set();
        const closeCodes = new Set();
        const closeToOpen = new Map();
        const openChars = [];
        const allChars = [];

        for (const [o, c] of ModelNameCleaner.#BRACKET_PAIRS) {
            const oc = o.charCodeAt(0);
            const cc = c.charCodeAt(0);
            openCodes.add(oc);
            closeCodes.add(cc);
            closeToOpen.set(cc, oc);
            openChars.push(escRe(o));
            allChars.push(escRe(o) + escRe(c));
        }

        ModelNameCleaner.#OPEN_BRACKET_CODES = openCodes;
        ModelNameCleaner.#CLOSE_BRACKET_CODES = closeCodes;
        ModelNameCleaner.#CLOSE_TO_OPEN_CODE = closeToOpen;
        ModelNameCleaner.#ALL_BRACKETS_RE = new RegExp(`[${allChars.join('')}]`, 'g');
        ModelNameCleaner.#LEAD_ARCH_RE = new RegExp(`^([A-Za-z0-9.\\-]+)(?=[${openChars.join('')}])`);

        for (const phrase of ModelNameCleaner.#RAW_ENUM_PHRASES) {
            ModelNameCleaner.#registerEnumPhrase(phrase);
        }
    }

    static #normEnumKey(str) {
        return String(str || '')
            .toLowerCase()
            .replace(ModelNameCleaner.#UNDERSCORE_RE, ' ')
            .replace(ModelNameCleaner.#WS_G_RE, ' ')
            .trim();
    }

    static #compactNorm(norm) {
        return norm.replace(ModelNameCleaner.#COMPACT_STRIP_RE, '');
    }

    static #registerEnumPhrase(phrase) {
        const norm = ModelNameCleaner.#normEnumKey(phrase);
        if (!norm || ModelNameCleaner.#AMBIGUOUS_SINGLE_WORDS.has(norm)) return;

        ModelNameCleaner.#ENUM_PHRASES.add(norm);
        const compact = ModelNameCleaner.#compactNorm(norm);
        if (compact.length >= 2 && !ModelNameCleaner.#AMBIGUOUS_SINGLE_WORDS.has(compact)) {
            ModelNameCleaner.#ENUM_COMPACT.add(compact);
        }
    }

    static #hasAnyBracket(str) {
        const openCodes = ModelNameCleaner.#OPEN_BRACKET_CODES;
        const closeCodes = ModelNameCleaner.#CLOSE_BRACKET_CODES;
        for (let i = 0; i < str.length; i++) {
            const code = str.charCodeAt(i);
            if (
                code === 40 || code === 41 || code === 91 || code === 93 || code === 123 || code === 125 ||
                (code > 127 && (openCodes.has(code) || closeCodes.has(code)))
            ) {
                return true;
            }
        }
        return false;
    }

    /**
     * Checks whether a single fragment represents an architecture or model type.
     */
    static isSingleArchItem(rawItem) {
        const trimPunctRe = ModelNameCleaner.#TRIM_PUNCT_RE;
        const norm = ModelNameCleaner.#normEnumKey(rawItem).replace(trimPunctRe, '');
        if (!norm) return true;

        const enumCompact = ModelNameCleaner.#ENUM_COMPACT;
        if (ModelNameCleaner.#ENUM_PHRASES.has(norm) || enumCompact.has(ModelNameCleaner.#compactNorm(norm))) {
            return true;
        }

        const len = norm.length;
        let i = 0;
        while (i < len && norm.charCodeAt(i) === 32) i++;
        let normEnd = len;
        while (normEnd > i && norm.charCodeAt(normEnd - 1) === 32) normEnd--;

        const nextSpace = norm.indexOf(' ', i);
        const isMultiToken = nextSpace !== -1 && nextSpace < normEnd;

        const anyCore = ModelNameCleaner.#ANY_CORE_TOKENS;
        const modifiers = ModelNameCleaner.#ARCH_MODIFIER_TOKENS;
        const paramSizeRe = ModelNameCleaner.#PARAM_SIZE_RE;
        const verTokenRe = ModelNameCleaner.#VER_TOKEN_RE;
        const tokenCompactStripRe = ModelNameCleaner.#TOKEN_COMPACT_STRIP_RE;
        const hyphenSplitRe = ModelNameCleaner.#HYPHEN_SPLIT_RE;

        let hasCore = false;

        while (i < normEnd) {
            let j = norm.indexOf(' ', i);
            if (j === -1 || j > normEnd) j = normEnd;
            const t = norm.slice(i, j).replace(trimPunctRe, '');
            i = j + 1;
            if (!t) continue;

            if (anyCore.has(t)) {
                hasCore = true;
                continue;
            }
            if (isMultiToken && enumCompact.has(t.replace(tokenCompactStripRe, ''))) {
                hasCore = true;
                continue;
            }

            // Handle hyphen compounds like "illustrious-xl", "noob-xl", "sd1.5-vae"
            // ('_' was already converted to ' ' by #normEnumKey)
            if (t.indexOf('-') !== -1) {
                const sub = t.split(hyphenSplitRe);
                let subCount = 0;
                let subAllOk = true;
                let subHasCore = false;

                for (let k = 0; k < sub.length; k++) {
                    const x = sub[k];
                    if (!x) continue;
                    subCount++;
                    if (anyCore.has(x)) {
                        subHasCore = true;
                    } else if (!modifiers.has(x) && !paramSizeRe.test(x) && !verTokenRe.test(x)) {
                        subAllOk = false;
                        break;
                    }
                }
                if (subCount > 1 && subAllOk && subHasCore) {
                    hasCore = true;
                    continue;
                }
            }

            if (modifiers.has(t) || paramSizeRe.test(t) || verTokenRe.test(t)) {
                continue;
            }

            return false;
        }

        return hasCore;
    }

    /**
     * Checks whether a delimited fragment contains only architectures, types, or parameter sizes.
     */
    static isArchOrTypeList(fragment) {
        const src = ModelNameCleaner.#hasAnyBracket(fragment)
            ? fragment.replace(ModelNameCleaner.#ALL_BRACKETS_RE, ' ').trim()
            : fragment.trim();
        if (!src) return false;

        const parts = src.split(ModelNameCleaner.#ARCH_LIST_SPLIT_RE);
        const paramSizeRe = ModelNameCleaner.#PARAM_SIZE_RE;

        // Allow standalone parameter sizes (e.g. "2.9B") only when paired with at least one arch item
        let hasArch = false;
        for (let i = 0; i < parts.length; i++) {
            const p = parts[i];
            if (!p) continue;
            if (ModelNameCleaner.isSingleArchItem(p)) {
                hasArch = true;
            } else if (!paramSizeRe.test(ModelNameCleaner.#normEnumKey(p))) {
                return false;
            }
        }
        return hasArch;
    }

    // Two-pass bracket stripper:
    // Pass 1 collects non-overlapping removable [start, end) spans using a stack (returns input as-is if none).
    // Pass 2 slices surviving segments together in a single pass.
    static #stripArchBrackets(text) {
        const len = text.length;
        const openCodes = ModelNameCleaner.#OPEN_BRACKET_CODES;
        const closeToOpen = ModelNameCleaner.#CLOSE_TO_OPEN_CODE;
        let stack = null;
        let removeRanges = null;

        for (let i = 0; i < len; i++) {
            const code = text.charCodeAt(i);
            if (code === 40 || code === 91 || code === 123 || (code > 127 && openCodes.has(code))) {
                if (!stack) stack = [];
                stack.push(code, i);
            } else if (
                stack &&
                stack.length > 0 &&
                (code === 41 || code === 93 || code === 125 || (code > 127 && closeToOpen.has(code)))
            ) {
                const expectedOpen = closeToOpen.get(code);
                for (let s = stack.length - 2; s >= 0; s -= 2) {
                    if (stack[s] === expectedOpen) {
                        const openIdx = stack[s + 1];
                        stack.length = s;
                        if (openIdx + 1 < i && ModelNameCleaner.isArchOrTypeList(text.slice(openIdx + 1, i))) {
                            if (!removeRanges) {
                                removeRanges = [openIdx, i + 1];
                            } else {
                                while (removeRanges.length > 0 && removeRanges[removeRanges.length - 2] >= openIdx) {
                                    removeRanges.length -= 2;
                                }
                                removeRanges.push(openIdx, i + 1);
                            }
                        }
                        break;
                    }
                }
            }
        }

        if (!removeRanges) return text;

        let out = '';
        let cursor = 0;
        for (let r = 0; r < removeRanges.length; r += 2) {
            const start = removeRanges[r];
            const end = removeRanges[r + 1];
            if (start > cursor) out += text.slice(cursor, start);
            out += ' ';
            cursor = end;
        }
        if (cursor < len) out += text.slice(cursor);
        return out;
    }

    static #splitTopLevel(text) {
        const parts = [];
        const len = text.length;
        const openCodes = ModelNameCleaner.#OPEN_BRACKET_CODES;
        const closeCodes = ModelNameCleaner.#CLOSE_BRACKET_CODES;
        const topSepRe = ModelNameCleaner.#TOP_SEP_RE;

        let segStart = 0;
        let sepBefore = '';
        let depth = 0;
        let next = 0;

        for (let i = 0; i < len; ) {
            const code = text.charCodeAt(i);
            if (code === 40 || code === 91 || code === 123 || (code > 127 && openCodes.has(code))) {
                depth++;
                i++;
                continue;
            }
            if (code === 41 || code === 93 || code === 125 || (code > 127 && closeCodes.has(code))) {
                if (depth > 0) depth--;
                i++;
                continue;
            }
            if (
                depth === 0 && (
                    code === 124 || code === 47 || code === 0xFF5C || code === 0x2014 || code === 0x2013 ||
                    (code === 32 && i + 1 < len && (
                        (next = text.charCodeAt(i + 1)) === 45 ||
                        next === 124 || next === 47 || next === 0xFF5C || next === 0x2014 || next === 0x2013
                    ))
                )
            ) {
                topSepRe.lastIndex = i;
                const m = topSepRe.exec(text);
                if (m) {
                    const s = text.slice(segStart, i).trim();
                    if (s) parts.push({ sep: sepBefore, text: s });
                    sepBefore = m[0];
                    i += m[0].length;
                    segStart = i;
                    continue;
                }
            }
            i++;
        }

        const tail = text.slice(segStart).trim();
        if (tail) parts.push({ sep: sepBefore, text: tail });
        return parts;
    }

    static #stripTrailingMultiArch(seg) {
        if (seg.indexOf('+') === -1 && seg.indexOf('&') === -1 && seg.indexOf('/') === -1) {
            return seg;
        }

        // Tokenize while keeping bracketed groups atomic so "(Hands + Feet + ...)" is never split
        const toks = [];
        const len = seg.length;
        const openCodes = ModelNameCleaner.#OPEN_BRACKET_CODES;
        const closeCodes = ModelNameCleaner.#CLOSE_BRACKET_CODES;
        let depth = 0;
        let start = -1;

        for (let i = 0; i < len; i++) {
            const code = seg.charCodeAt(i);
            if (code === 40 || code === 91 || code === 123 || (code > 127 && openCodes.has(code))) {
                if (start === -1) start = i;
                depth++;
            } else if (code === 41 || code === 93 || code === 125 || (code > 127 && closeCodes.has(code))) {
                if (start === -1) start = i;
                if (depth > 0) depth--;
            } else if (code === 32 && depth === 0) {
                if (start !== -1) {
                    toks.push(seg.slice(start, i));
                    start = -1;
                }
            } else if (start === -1) {
                start = i;
            }
        }
        if (start !== -1) toks.push(seg.slice(start));
        if (toks.length < 3) return seg;

        const listSepRe = ModelNameCleaner.#LIST_SEP_TOKEN_RE;
        const runs = [];
        const seps = [];
        let cur = [];

        for (let i = 0; i < toks.length; i++) {
            const t = toks[i];
            if (listSepRe.test(t)) {
                runs.push(cur);
                seps.push(t);
                cur = [];
            } else {
                cur.push(t);
            }
        }
        runs.push(cur);

        if (runs.length < 2 || !ModelNameCleaner.isSingleArchItem(runs[runs.length - 1].join(' '))) {
            return seg;
        }

        let firstMixed = runs.length - 2;
        while (firstMixed > 0 && runs[firstMixed].length > 0 && ModelNameCleaner.isSingleArchItem(runs[firstMixed].join(' '))) {
            firstMixed--;
        }

        const mToks = runs[firstMixed];
        let cut = null;
        let tailStr = '';
        for (let k = mToks.length - 1; k >= 0; k--) {
            tailStr = tailStr ? `${mToks[k]} ${tailStr}` : mToks[k];
            if (ModelNameCleaner.isSingleArchItem(tailStr)) {
                cut = k;
            } else if (cut !== null) {
                break;
            }
        }

        let keepRuns;
        let keepSeps;
        if (cut === null) {
            if (firstMixed < runs.length - 2) {
                keepRuns = runs.slice(0, firstMixed + 1);
                keepSeps = seps.slice(0, firstMixed);
            } else {
                return seg;
            }
        } else {
            const leftToks = mToks.slice(0, cut);
            keepRuns = runs.slice(0, firstMixed);
            keepSeps = seps.slice(0, firstMixed);
            if (leftToks.length > 0) {
                keepRuns.push(leftToks);
            } else {
                keepSeps = seps.slice(0, Math.max(0, firstMixed - 1));
            }
        }

        if (keepRuns.length === 0) return seg;

        const out = [];
        for (let i = 0; i < keepRuns.length; i++) {
            if (i > 0 && i - 1 < keepSeps.length) out.push(keepSeps[i - 1]);
            out.push(...keepRuns[i]);
        }
        const res = out.join(' ').trim();
        return res.length >= 2 ? res : seg;
    }

    static #stripTrailingArchTail(seg, isCheckpoint, skipTail) {
        const diffusionRe = ModelNameCleaner.#DIFFUSION_RE;

        // 1. Strip explicit trailing "for <arch-list>" (e.g. "... for moss base")
        const mFor = seg.match(ModelNameCleaner.#TAIL_FOR_RE);
        if (mFor && !diffusionRe.test(mFor[1]) && ModelNameCleaner.isArchOrTypeList(mFor[1])) {
            const head = seg.slice(0, mFor.index).trim();
            if (head.length >= 2) seg = head;
        }

        // 2. Strip trailing multi-arch lists joined by +, &, /, //
        if (!skipTail) {
            seg = ModelNameCleaner.#stripTrailingMultiArch(seg);
        }

        // 3. Strip trailing LoRA / LyCORIS / DoRA / LoCon / LoHA without leaving an orphan category word
        if (!skipTail) {
            const mType = seg.match(ModelNameCleaner.#TAIL_TYPE_RE);
            if (mType) {
                const head = seg.slice(0, mType.index).trim();
                if (head.length >= 2 && !ModelNameCleaner.#ORPHAN_BEFORE_LORA_RE.test(head)) {
                    seg = head;
                }
            }
        }

        // 4. For non-checkpoints, strip bare trailing architecture tokens (never right after a list separator)
        if (!isCheckpoint && !skipTail) {
            const toks = seg.split(' ');
            const tlen = toks.length;
            if (tlen >= 2) {
                const maxK = Math.min(3, tlen - 1);
                const hasDiffusion = diffusionRe.test(seg);
                const listSepRe = ModelNameCleaner.#LIST_SEP_TOKEN_RE;
                const verXlRe = ModelNameCleaner.#VER_XL_RE;
                const segLen = seg.length;

                const tailStrs = new Array(maxK);
                let curTail = '';
                for (let j = 1; j <= maxK; j++) {
                    const tok = toks[tlen - j];
                    curTail = curTail ? `${tok} ${curTail}` : tok;
                    tailStrs[j - 1] = curTail;
                }

                for (let k = maxK; k >= 1; k--) {
                    const tail = tailStrs[k - 1];
                    const prev = toks[tlen - k - 1];
                    if (listSepRe.test(prev) || prev.endsWith(',')) continue;

                    const headEnd = segLen - tail.length - 1;
                    if (headEnd < 3) continue;
                    if (tail.length === 2 && tail.toLowerCase() === 'xl') continue;
                    if (hasDiffusion && diffusionRe.test(seg.slice(0, headEnd))) continue;

                    if (ModelNameCleaner.isSingleArchItem(tail) && !verXlRe.test(tail)) {
                        const head = seg.slice(0, headEnd).trim();
                        if (head.length < 3) continue;

                        if (prev.length === 3 && prev.toLowerCase() === 'for') {
                            const h2 = seg.slice(0, headEnd - prev.length - 1).trim();
                            if (h2.length >= 2) seg = h2;
                        } else {
                            seg = head;
                        }
                        break;
                    }
                }
            }
        }

        return seg;
    }

    /**
     * Cleans a model or LoRA display name by removing redundant architecture and type noise.
     * Falls back to the normalized original name if cleaning would leave an empty string.
     */
    static clean(rawName, rawType) {
        if (!rawName || typeof rawName !== 'string') return '';

        const original = rawName.replace(ModelNameCleaner.#WS_G_RE, ' ').trim();
        const mtype = rawType ? String(rawType).toLowerCase() : '';
        const isCheckpoint = mtype === 'checkpoint';
        const skipTail = ModelNameCleaner.#SKIP_TAIL_TYPES.has(mtype);

        let name = original;

        // 0. Strip leading arch glued to an opening bracket (e.g. "anima【Bocchi the Rock!】...")
        const mLead = name.match(ModelNameCleaner.#LEAD_ARCH_RE);
        if (mLead && ModelNameCleaner.isSingleArchItem(mLead[1])) {
            const rest = name.slice(mLead[0].length).trim();
            if (rest.length >= 2) name = rest;
        }

        // 1. Strip any bracket pair containing only architecture / type tokens
        const withoutBrackets = ModelNameCleaner.#stripArchBrackets(name);
        if (withoutBrackets !== name) {
            name = withoutBrackets.replace(ModelNameCleaner.#MULTI_WS_RE, ' ').trim();
        }

        // 2. Process top-level segments without splitting inside brackets
        const parts = ModelNameCleaner.#splitTopLevel(name);
        const partCount = parts.length;

        if (partCount > 0) {
            const isArch = new Array(partCount);
            const modeOnlyRe = ModelNameCleaner.#MODE_ONLY_RE;
            let onlyModesLeft = partCount > 1;
            let nonArchCount = 0;

            for (let i = 0; i < partCount; i++) {
                const arch = ModelNameCleaner.isArchOrTypeList(parts[i].text);
                isArch[i] = arch;
                if (!arch) {
                    nonArchCount++;
                    if (onlyModesLeft && !modeOnlyRe.test(parts[i].text)) {
                        onlyModesLeft = false;
                    }
                }
            }
            if (nonArchCount === 0) onlyModesLeft = false;

            const kept = [];
            for (let i = 0; i < partCount; i++) {
                const part = parts[i];
                // Keep the leading arch segment when all other segments are only mode labels
                // (e.g. "Minimax H3 Turbo | REF2VA | FL2VA | Hybrid")
                if (onlyModesLeft && i === 0 && isArch[0]) {
                    kept.push(part);
                    continue;
                }
                if (isArch[i]) continue;

                const cleaned = ModelNameCleaner.#stripTrailingArchTail(part.text, isCheckpoint, skipTail);
                if (cleaned && (cleaned === part.text || !ModelNameCleaner.isArchOrTypeList(cleaned))) {
                    kept.push(cleaned === part.text ? part : { sep: part.sep, text: cleaned });
                }
            }

            if (kept.length > 0) {
                let out = kept[0].text;
                for (let i = 1; i < kept.length; i++) {
                    const s = kept[i].sep.trim();
                    if (s === '｜' || s === '|') out += ` | ${kept[i].text}`;
                    else if (s === '—' || s === '–' || s === '-') out += ` - ${kept[i].text}`;
                    else out += ` ${s} ${kept[i].text}`;
                }
                name = out;
            }
        }

        // 3. Strip "[for ]<arch>" directly before a surviving parenthetical (e.g. "TURBO for ANIMA (less steps)")
        if (!isCheckpoint && !skipTail && name.endsWith(')')) {
            const mPrePar = name.match(ModelNameCleaner.#PRE_PAR_RE);
            if (
                mPrePar &&
                ModelNameCleaner.isSingleArchItem(mPrePar[3]) &&
                !(mPrePar[3].length === 2 && mPrePar[3].toLowerCase() === 'xl')
            ) {
                const head = mPrePar[1].trim();
                if (head.length >= 3) {
                    name = `${head} ${mPrePar[4]}`;
                }
            }
        }

        // 4. Trim stray leading/trailing separators and collapse duplicate spaces
        name = name.replace(ModelNameCleaner.#EDGE_SEP_RE, '').replace(ModelNameCleaner.#MULTI_WS_RE, ' ').trim();

        return name || original;
    }
}

/**
 * RULE FORMAT
 *
 * +tag        → tag must exist
 * -tag        → tag must NOT exist
 * +tag1|tag2  → tag1 OR tag2 must exist
 *
 * Notes:
 * - AND is implicit between blocks
 * - Only '|' is allowed inside a block
 */
function compileFilterItemsRules(rules) {
    if (!Array.isArray(rules) || rules.length === 0) return [];

    const blocksRegex = /[+\-][^+\-]+/g;
    const parsePath = pathInput => {
        if (!pathInput) return [];
        if (Array.isArray(pathInput)) return pathInput;
        if (typeof pathInput === 'string') return pathInput.includes('.') ? pathInput.split('.') : [pathInput];
        return [pathInput];
    };

    function traverseLeafs(node, keyPath, idx, visitor) {
        if (node == null) return true;

        if (idx >= keyPath.length) {
            if (Array.isArray(node)) {
                for (let i = 0; i < node.length; i++) {
                    if (!traverseLeafs(node[i], keyPath, idx, visitor)) return false;
                }
                return true;
            }
            return visitor(node);
        }

        const key = keyPath[idx];
        const nextVal = node[key];

        if (Array.isArray(nextVal)) {
            for (let i = 0; i < nextVal.length; i++) {
                if (!traverseLeafs(nextVal[i], keyPath, idx + 1, visitor)) return false;
            }
            return true;
        } else if (nextVal != null) {
            return traverseLeafs(nextVal, keyPath, idx + 1, visitor);
        }

        return true;
    }

    return rules.map((rule, ruleIndex) => {
        if (!rule || !Array.isArray(rule.conditions) || !rule.conditions.length) return null;

        const mainKey = parsePath(rule.key);
        if (mainKey.length === 0) return null;

        const innerKey = parsePath(rule.innerKey);
        const isNumber = rule.type === 'number';

        const conditionMatchers = rule.conditions.map(conditionStr => {
            const blocks = conditionStr.match(blocksRegex);
            if (!blocks) return null;

            const plusBlocks = [];
            const minusBlocks = [];

            for (let i = 0; i < blocks.length; i++) {
                const block = blocks[i];
                const prefix = block[0];
                const content = block.slice(1);
                if (!content) continue;

                const tags = content.split('|').filter(Boolean).map(val => isNumber ? Number(val) : String(val));
                if (tags.length === 0) continue;

                const tagSet = new Set(tags);
                if (prefix === '+') {
                    plusBlocks.push(tagSet);
                } else {
                    minusBlocks.push(tagSet);
                }
            }

            if (plusBlocks.length === 0 && minusBlocks.length === 0) return null;

            return {
                plusBlocks,
                minusBlocks,
                targetPlusMask: (1 << plusBlocks.length) - 1,
                isNumber
            };
        }).filter(Boolean);

        if (conditionMatchers.length === 0) return null;

        const shouldApply = typeof rule.shouldApply === 'function' ? rule.shouldApply : null;

        // Evaluates a single scope (item or inner object) against condition blocks
        function checkScope(scopeNode, keyPath, condition) {
            const { plusBlocks, minusBlocks, targetPlusMask, isNumber } = condition;
            let currentPlusMask = 0;
            let failed = false;

            const visitLeaf = (val) => {
                const target = isNumber ? Number(val) : String(val);

                for (let i = 0; i < minusBlocks.length; i++) {
                    if (minusBlocks[i].has(target)) {
                        failed = true;
                        return false;
                    }
                }

                for (let i = 0; i < plusBlocks.length; i++) {
                    if ((currentPlusMask & (1 << i)) === 0) {
                        if (plusBlocks[i].has(target)) {
                            currentPlusMask |= (1 << i);
                        }
                    }
                }

                return true;
            };

            traverseLeafs(scopeNode, keyPath, 0, visitLeaf);

            return !failed && (currentPlusMask === targetPlusMask);
        }

        // Traverses mainKey to locate scope nodes and evaluate conditions
        function evaluateRuleOnItem(item, condition) {
            if (item == null) return false;

            // If no innerKey, scope is the item evaluated along mainKey
            if (innerKey.length === 0) {
                return checkScope(item, mainKey, condition);
            }

            // If innerKey exists, evaluate each scope node at mainKey independently
            function traverseScopes(node, idx) {
                if (node == null) return false;

                if (idx >= mainKey.length) {
                    if (Array.isArray(node)) {
                        for (let i = 0; i < node.length; i++) {
                            if (checkScope(node[i], innerKey, condition)) return true;
                        }
                        return false;
                    }
                    return checkScope(node, innerKey, condition);
                }

                const key = mainKey[idx];
                const nextVal = node[key];

                if (Array.isArray(nextVal)) {
                    for (let i = 0; i < nextVal.length; i++) {
                        if (traverseScopes(nextVal[i], idx + 1)) return true;
                    }
                    return false;
                }

                return traverseScopes(nextVal, idx + 1);
            }

            return traverseScopes(item, 0);
        }

        return {
            index: ruleIndex,
            // Returns true if item matches filter condition (item should be hidden)
            isMatch(item) {
                if (shouldApply && !shouldApply(item)) return false;

                for (let c = 0; c < conditionMatchers.length; c++) {
                    if (evaluateRuleOnItem(item, conditionMatchers[c])) {
                        return true;
                    }
                }
                return false;
            }
        };
    }).filter(Boolean);
}

function filterItems(items, rules, options) {
    if (!Array.isArray(items) || items.length === 0) return [];

    const compiledRules = (options && options.compiledRules) ? options.compiledRules : compileFilterItemsRules(rules);

    if (!compiledRules || compiledRules.length === 0) return items;

    const numRules = compiledRules.length;
    const numItems = items.length;
    const result = [];

    for (let i = 0; i < numItems; i++) {
        const item = items[i];
        let isFilteredOut = false;

        for (let r = 0; r < numRules; r++) {
            if (compiledRules[r].isMatch(item)) {
                isFilteredOut = true;
                break;
            }
        }

        if (!isFilteredOut) {
            result.push(item);
        }
    }

    return result;
}


// PLACEHOLDER
// TODO: notifications
function notify(text, icon) {
    console.log('TODO: notifications');
    const div = insertElement('div', document.body, { class: 'notification-placeholder' }, text);
    if (icon) div.prepend(getIcon(icon));
    setTimeout(() => {
        div.remove();
    }, 3000);
}

function loadLanguagePack(language, forceReload = false) {
    if (!CONFIG.langauges.includes(language)) language = 'en';
    const key = `civitai-lite-viewer--languagePack:${language}`;
    const cachedLanguagePack = tryParseLocalStorageJSON(key, {}) ?? {};

    const updateMenu = () => {
        document.querySelector('#language-list li.active')?.classList.remove('active');
        document.querySelector(`#language-list li[lang="${language}"]`)?.classList.add('active');
        document.documentElement.setAttribute('lang', language);
        Controller.updateMainMenu();
    }

    window.languagePack = cachedLanguagePack.version === CONFIG.version && cachedLanguagePack.language === language ? cachedLanguagePack.languagePack ?? {} : {};
    if (typeof window.languagePack !== 'object' || !Object.keys(window.languagePack).length) {
        fetch(`_locales/${language}/language.json?v=${Number(CONFIG.version)}`)
        .then(response => response.json())
        .then(data => {
            localStorage.setItem(key, JSON.stringify({ languagePack: data, loaded: new Date().toISOString(), version: CONFIG.version, language }));
            window.languagePack = data;
            updateMenu();
            Controller.gotoPage(location.hash || '#home');
        });
    } else {
        updateMenu();
        if (forceReload) Controller.gotoPage(location.hash || '#home');
    }
}

function calcCharsInString(string, char, maxCount = 999) {
    let count = 0;
    let pos = string.indexOf(char);
    while (pos !== -1 && count < maxCount) {
        count++;
        pos = string.indexOf(char, pos + 1);
    }

    return count;
}

function savePageSettings() {
    localStorage.setItem('civitai-lite-viewer--settings', JSON.stringify({ settings: SETTINGS, version: CONFIG.version }));
}

function clearCache(mode = 'old') {
    const data = {};
    if (mode === 'all') {
        data.mode = 'all';
    } else {
        data.mode = 'max-age-expired';
        data.urlMask = [];
        if (!SETTINGS.autoplay) data.urlMask.push('^.*anim=true.*[?&]target=model-card.*[?&]format=webp'); // If autoplay is disabled, remove all animated images
    }
    return sendMessageToSW({ action: 'clear_cache', data }).then(result => result.response);
}

async function performHardCleanup() {
    CONFIG.langauges.forEach(lang => localStorage.removeItem(`civitai-lite-viewer--languagePack:${lang}`));
    localStorage.removeItem('civitai-lite-viewer--time:nextCacheClearTime');
    sessionStorage.setItem('civitai-lite-viewer--cacheCleared', 'true');
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames.map(name => caches.delete(name)));
}

function clearUrlFromLocalParams(url) {
    const urlObj = new URL(url);
    CONFIG.local_params.forEach(param => urlObj.searchParams.delete(param));
    return urlObj.toString();
}

function matchLinkDrop(e) {
    const draggedTypes = Array.from(e.dataTransfer.types);
    return draggedTypes.includes('text/uri-list') && !draggedTypes.includes('x-source-type');
}

// Clear old cache (Cleaning every 5 minutes)
let cacheClearTimer = null;
function tryClearCache() {
    try {
        const key ='civitai-lite-viewer--time:nextCacheClearTime';
        const nextCacheClearTime = localStorage.getItem(key) ?? (Date.now() - 1000);
        if (+(new Date(nextCacheClearTime)) < Date.now()) {
            localStorage.setItem(key, new Date(Date.now() + 5 * 60 * 1000).toISOString());
            clearCache('old');
        }
    } catch (_) {
        console.error(_);
    }
}

function onBodyClick(e) {
    if (e.altKey || SETTINGS.civitaiLinksAltClickByDefault) {
        const href = e.target.closest('a[href]:not(.link-open-civitai)')?.getAttribute('href');
        if (href) {
            const { localUrl } = Controller.parseCivUrl(href);
            if (localUrl) {
                e.preventDefault();
                Controller.navigate({ hash: localUrl });
                return;
            }
        }
    }

    if (e.ctrlKey) return;

    const link = e.target.closest('a[href^="#"]:not([target="_blank"])');
    if (link) {
        e.preventDefault();

        const href = link.getAttribute('href');
        const replace = link.hasAttribute('data-replace-history');

        Controller.navigate({ hash: href, historyMode: replace ? 'replace' : 'push' });
    }
}

function onBodyPointerDown(e) {
    if (e.ctrlKey || e.altKey || (e.pointerType === 'mouse' && e.button !== 0)) return;

    const link = e.target.closest('a[href^="#"]:not([target="_blank"])');
    if (!link) return;

    const href = link.getAttribute('href');

    if (e.pointerType !== 'touch') return Controller.preparePage(href);

    let touchTimer = null;

    const cleanup = () => {
        clearTimeout(touchTimer);
        link.removeEventListener('pointermove', cleanup);
        link.removeEventListener('pointerup', cleanup);
        link.removeEventListener('pointercancel', cleanup);
    };

    touchTimer = setTimeout(() => {
        Controller.preparePage(href);
        touchTimer = null;
    }, 150);

    link.addEventListener('pointermove', cleanup, { once: true });
    link.addEventListener('pointerup', cleanup, { once: true });
    link.addEventListener('pointercancel', cleanup, { once: true });
}

// TODO: check for animation in images
function onBodyPointerOver(e) {
    // tooltips
    const lilpipe = e.target.closest('[lilpipe-text]:not([lilpipe-showed]):not([lilpipe-showed-delay])');
    if (lilpipe) {
        return startLilpipeEvent(e, { target: lilpipe });
    }

    // link previews
    if (e.altKey) {
        const preview = e.target.closest('[data-link-preview]:not([lilpipe-showed]):not([lilpipe-showed-delay])');
        if (preview) {
            return startLinkPreviewEvent(e, { target: preview });
        }
    }

    // videos
    const videoPLayback = e.target.closest('.video-hover-play');
    if (videoPLayback) startVideoPlayEvent(videoPLayback);

    // images
    // const imageAnimationPLay = e.target.closest('.image-hover-play');
    // if (imageAnimationPLay) showOriginalImage(imageAnimationPLay);
}

function onBodyFocus(e) {
    // tooltips
    const lilpipe = e.target.closest('[lilpipe-text]:not([lilpipe-showed]):not([lilpipe-showed-delay])');
    if (lilpipe) {
        return startLilpipeEvent(e, { fromFocus: true, target: lilpipe });
    }

    // link previews
    // const preview = e.target.closest('[data-link-preview]:not([lilpipe-showed]):not([lilpipe-showed-delay])');
    // if (preview) {
    //     return startLinkPreviewEvent(e, { fromFocus: true, target: preview });
    // }

    // videos
    const videoPLayback = e.target.closest('.video-hover-play');
    if (videoPLayback) startVideoPlayEvent(videoPLayback, { fromFocus: true });

    // images
    // const imageAnimationPLay = e.target.closest('.image-hover-play');
    // if (imageAnimationPLay) showOriginalImage(imageAnimationPLay);
}

function onVisibilityChange() {
    const isVisible = !document.hidden;
    if (isVisible) {
        /** @type {NodeListOf<HTMLVideoElement & { _wasPlaying?: boolean }>} */
        const videos = document.querySelectorAll('.media-container[data-autoplay] video');
        videos
        .forEach(video => {
            if (!video._wasPlaying) return;
            video.play().catch(() => null);
            video._wasPlaying = false;
        });
        if (!cacheClearTimer) {
            tryClearCache();
            cacheClearTimer = setInterval(tryClearCache, 60000);
        }
    } else {
        /** @type {NodeListOf<HTMLVideoElement & { _wasPlaying?: boolean }>} */
        const videos = document.querySelectorAll('.media-container[data-autoplay] video');
        videos
        .forEach(video => {
            if (video.paused) video._wasPlaying = false;
            else {
                video.pause();
                video._wasPlaying = true;
            }
        });
        document.querySelectorAll('.media-container.focus-play-timer').forEach(v => v.classList.remove('focus-play-timer'));
        document.querySelectorAll('.media-container.focus-play').forEach(v => stopVideoPlayEvent({target: v.closest('.video-hover-play')}));
        if (cacheClearTimer) {
            clearInterval(cacheClearTimer);
            cacheClearTimer = null;
        }
    }
}

function languageToggleClick(e) {
    if (e.target.closest('#language-button')) {
        document.getElementById('language-list').classList.toggle('hidden');
        document.querySelectorAll('#language-list li img[data-src]').forEach(img => {
            img.setAttribute('src', img.getAttribute('data-src'));
            img.removeAttribute('data-src');
        });
        return;
    }

    const li = e.target.closest('#language-list li[lang]');
    if (li) {
        const language = li.getAttribute('lang');
        SETTINGS.language = CONFIG.langauges.includes(language) ? language : 'en';
        savePageSettings();
        loadLanguagePack(SETTINGS.language, true);
        document.getElementById('language-list').classList.add('hidden');
        return;
    }
}

const pendingMedia = new Map();
let batchTimer = null;
function markMediaAsLoadedWhenReady(el, isOk = true) {
    if (!el.parentElement?.classList.contains('loading') && !el.parentElement?.classList.contains('error')) return;

    pendingMedia.set(el, isOk);

    if (batchTimer) return;
    batchTimer = requestAnimationFrame(() => {
        batchTimer = null;
        const readyImages = [];
        const instantMedia = [];

        const markMediaElement = (media, ok) => {
            const parent = media.parentElement;
            if (!parent) return;
            parent.classList.remove('loading');
            parent.classList.toggle('error', !ok);
            if (ok) {
                // parent.style.backgroundColor = '';
                parent.style.backgroundImage = '';
            }
        };

        for (const [media, ok] of pendingMedia) {
            if (!media.isConnected) continue;
            if (media.tagName === 'IMG') readyImages.push([media, ok]);
            else instantMedia.push([media, ok]);
        }
        pendingMedia.clear();

        // videos
        for (const [media, ok] of instantMedia) {
            markMediaElement(media, ok);
        }

        // images (Waiting to eliminate possible flickering)
        if (readyImages.length) {
            setTimeout(() => requestAnimationFrame(() => {
                for (const [img, ok] of readyImages) {
                    if (!img.isConnected) continue;
                    markMediaElement(img, ok);
                }
            }), 180);
        }
    });
}
function onMediaElementLoaded(e) {
    const tag = e.target.tagName;
    if (tag !== 'IMG' && tag !== 'VIDEO') return;
    markMediaAsLoadedWhenReady(e.target, e.type !== 'error');
}

let isPageScrolled = false;
function onScroll() {
    const scrollTop = document.documentElement.scrollTop;
    Controller.onScroll(scrollTop);

    if (scrollTop > 200) {
        if (!isPageScrolled) {
            isPageScrolled = true;
            document.body.classList.add('page-scrolled');
        }
    } else if (isPageScrolled) {
        isPageScrolled = false;
        document.body.classList.remove('page-scrolled');
    }
}

function onResize() {
    Controller.onResize();
}

function onPopState(e) {
    const savedState = e.state;
    const hash = location.hash || '#home';
    Controller.gotoPage(hash, savedState);
}

function onDragstart_setDragCanvas(e, original) {
    const ghost = createElement('canvas', { class: 'drag-ghost-container drag-ghost-image' });
    const width = original.naturalWidth || original.videoWidth;
    const height = original.naturalHeight || original.videoHeight;
    const scale = Math.min(200 / Math.max(width, height), 1);
    const scaledWidth = width * scale;
    const scaledHeight = height * scale;
    ghost.style.width = `${scaledWidth}px`;
    ghost.style.height = `${scaledHeight}px`;
    ghost.width = scaledWidth;
    ghost.height = scaledHeight;

    // draw small image
    const ctx = ghost.getContext('2d', { alpha: true });
    ctx.drawImage(original, 0, 0, scaledWidth, scaledHeight);

    document.body.appendChild(ghost);

    e.dataTransfer.setDragImage(ghost, Math.round(scaledWidth * .5), Math.round(scaledHeight * .5));
    setTimeout(() => ghost.remove(), 0);
}

function onDragstart(e) {
    if (!(e.target instanceof HTMLElement)) return;

    const link = e.target?.closest('a');
    if (link) {
        const title = link.getAttribute('data-draggable-title') || link.textContent.trim();
        const href = link.href;

        // Apply default browser behavior for dragging links
        e.dataTransfer.setData('text/plain', title);
        e.dataTransfer.setData('text/uri-list', href);
        e.dataTransfer.setData('text/html', `<a href="${href}">${escapeHtml(title)}</a>`);
        e.dataTransfer.dropEffect = 'link';

        // Show ghost bubble with title
        const ghost = createElement('div', { class: 'drag-ghost-container drag-ghost-link' });

        let dragIcon = null;
        const originalImg = link.querySelector('.media-container:not(.loading) img[src]');
        if (originalImg) {
            dragIcon = originalImg.cloneNode(true);
            dragIcon.className = 'drag-ghost-img';
            ghost.appendChild(dragIcon);
        } else {
            const originalMedia = link.querySelector('.media-container.loading');
            const backgroundImage = originalMedia?.style.backgroundImage;
            if (backgroundImage) {
                dragIcon = insertElement('div', ghost, { class: 'drag-ghost-img loading', style: `background-image: ${backgroundImage};` });
            }
        }

        const infoWrapper = insertElement('div', ghost, { class: 'drag-ghost-info' });
        if (title && title !== href) insertElement('div', infoWrapper, { class: 'drag-ghost-title' }, title);
        else infoWrapper.classList.add('info-only-url');
        const urlElement = insertElement('div', infoWrapper, { class: 'drag-ghost-url' });

        try {
            const url = new URL(href);
            if (url.origin === location.origin) {
                if (url.pathname !== '/') {
                    insertElement('span', urlElement, { class: 'darker-text' }, url.pathname);
                }

                if (url.hash) {
                    insertElement('b', urlElement, { class: 'light-text' }, '#');
                    insertElement('span', urlElement, undefined, url.hash.substring(1));
                }

                if (url.pathname === '/' && !url.hash) {
                    insertElement('span', urlElement, { class: 'darker-text' }, '/');
                }

                if (!dragIcon) {
                    dragIcon = getIcon('civitai');
                    dragIcon.classList.add('drag-ghost-img', 'img-small');
                    ghost.prepend(dragIcon);
                }
            } else {
                if (url.protocol === 'https:') {
                    insertElement('span', urlElement, { class: 'darker-text' }, `${url.protocol}//`);
                } else {
                    insertElement('span', urlElement, { class: 'warning-text' }, url.protocol);
                    insertElement('span', urlElement, { class: 'darker-text' }, '//');
                }
                insertElement('b', urlElement, undefined, url.host);
                insertElement('span', urlElement, { class: 'darker-text' }, `${url.pathname + url.search}`);
            }
        } catch (_) {
            urlElement.textContent = href;
        }

        document.body.appendChild(ghost);

        e.dataTransfer.setDragImage(ghost, Math.round(ghost.offsetWidth * .5), Math.round(ghost.offsetHeight * .5));
        setTimeout(() => ghost.remove(), 0);
        return;
    }

    if (e.target?.tagName === 'IMG') {
        const original = e.target;

        // Apply default browser behavior for dragging images
        // (The browser may try to place the "Files" field itself, so there is no point in canceling it on error)
        try {
            const url = new URL(original.src);
            const clearUrl = clearUrlFromLocalParams(url);
            e.dataTransfer.setData('text/uri-list', clearUrl);
            // e.dataTransfer.setData('DownloadURL', `image/webp:${url.pathname.split('/').at(-1)}:${clearUrl}`); // work weird
            e.dataTransfer.setData('x-source-type', 'image');
        } catch (_) {}

        onDragstart_setDragCanvas(e, original);
        return;
    }

    if (e.target?.tagName === 'VIDEO') {
        const original = e.target;

        // Disable dragging when interacting with controls
        if (original.hasAttribute('controls') && e.offsetY > original.clientHeight - 80) return e.preventDefault();

        // Apply default browser behavior for dragging images
        try {
            const url = new URL(original.src);
            const clearUrl = clearUrlFromLocalParams(url);
            e.dataTransfer.setData('text/uri-list', clearUrl);
            // The browser itself does not place the "Files" field when dragging a video, so let it at least download it if necessary
            e.dataTransfer.setData('DownloadURL', `video/webp:${url.pathname.split('/').at(-1)}:${clearUrl}`);
            e.dataTransfer.setData('x-source-type', 'video');
        } catch (_) {
            return e.preventDefault();
        }

        onDragstart_setDragCanvas(e, original);
        return;
    }
}

function onDragover(e) {
    const match = matchLinkDrop(e);
    if (match) e.preventDefault();
}

function onDrop(e) {
    const match = matchLinkDrop(e);
    if (!match) return;
    e.preventDefault();

    document.body.classList.remove('drop-hover');
    document.getElementById('drop-link-container').classList.remove('drop-hover');

    const target = e.target.closest('#drop-link-container');
    if (!target) return;

    const dt = e.dataTransfer;
    const href = dt.getData('text/uri-list');
    const { localUrl } = Controller.parseCivUrl(href);
    if (!localUrl) {
        try {
            const url = new URL(href);
            if (url.origin !== location.origin) throw new Error('Unsupported url');
            Controller.navigate({ hash: url.hash });
        } catch (_) {
            notify('Unsupported url');
        }
        return;
    }

    Controller.navigate({ hash: localUrl });
}

function onDragenter(e) {
    const match = matchLinkDrop(e);
    if (!match) return;
    e.preventDefault();

    document.body.classList.add('drop-hover');
    const dropLinkContainer = document.getElementById('drop-link-container');
    if (dropLinkContainer.contains(e.target)) dropLinkContainer.classList.add('drop-hover');
}

function onDragleave(e) {
    const dropLinkContainer = document.getElementById('drop-link-container');
    if (!dropLinkContainer.contains(e.relatedTarget)) dropLinkContainer.classList.remove('drop-hover');
    if (document.body.contains(e.relatedTarget)) return;
    const match = matchLinkDrop(e);
    if (!match) return;
    e.preventDefault();

    document.body.classList.remove('drop-hover');
}

function playVideo(mediaContainer, classCheck = 'focus-play') {
    if (mediaContainer.classList.contains(classCheck)) return Promise.reject();
    mediaContainer.classList.add(classCheck);

    const src = mediaContainer.getAttribute('data-src');
    const timestamp = mediaContainer.getAttribute('data-timestamp');

    if (mediaContainer.querySelector('video')) return Promise.reject();

    const video = createElement('video', { class: 'media-element', draggable: 'true' });
    if (!SETTINGS.disableCrossorigin) video.setAttribute('crossorigin', 'anonymous');
    video.volume = Number(mediaContainer.getAttribute('data-volume')) || 0;
    video.muted = mediaContainer.getAttribute('data-muted') !== 'false';
    video.playbackRate = Number(mediaContainer.getAttribute('data-playback-rate')) || 1;
    video.loop = true;
    if (mediaContainer.hasAttribute('data-playsinline')) video.playsInline = true;
    if (mediaContainer.hasAttribute('data-controls')) video.controls = true;

    video.setAttribute('src', src);
    video.currentTime = +timestamp;
    video.play().catch(() => null);

    return new Promise((resolve, reject) => {
        const canplayEventName = +timestamp > 0 ? 'seeked' : 'canplay';
        const play = e => {
            video.removeEventListener(canplayEventName, play);
            video.removeEventListener('error', play);
            if (!mediaContainer.classList.contains(classCheck)) {
                video.src = '';
                reject();
                return;
            }

            // Check that the target time has not changed during the download
            if (timestamp !== mediaContainer.getAttribute('data-timestamp')) video.currentTime = Number(mediaContainer.getAttribute('data-timestamp'));

            mediaContainer.classList.toggle('error', e.type === 'error');
            const mediaElement = mediaContainer.querySelector('.media-element:not([inert])');
            video.style.cssText = mediaElement.style.cssText;
            mediaElement.replaceWith(video);
            resolve();
        };

        video.addEventListener(canplayEventName, play, { once: true });
        video.addEventListener('error', play, { once: true });
    });
}

function pauseVideo(mediaContainer, classCheck = 'focus-play') {
    if (!mediaContainer.classList.contains(classCheck)) return;
    mediaContainer.classList.remove(classCheck);

    const video = mediaContainer.querySelector('video:not([inert])');
    if (!video || video.paused) return;

    video.pause();

    mediaContainer.setAttribute('data-volume', String(video.volume));
    mediaContainer.setAttribute('data-muted', String(video.muted));
    mediaContainer.setAttribute('data-playback-rate', String(video.playbackRate));

    // Resize if enabled
    let { videoWidth: width, videoHeight: height } = video;
    let cropWidth = width, cropHeight = height, offsetX = 0, offsetY = 0, targetWidth = width, targetHeight = height;
    if (mediaContainer.hasAttribute('data-resize')) {
        ([ targetWidth, targetHeight ] = mediaContainer.getAttribute('data-resize').split(':').map(Number));
        const newRatio = targetWidth / targetHeight;
        cropWidth = Math.min(width, Math.round(height * newRatio));
        cropHeight = Math.min(height, Math.round(width / newRatio));
        offsetX = Math.round((width - cropWidth) * .5);
        offsetY = Math.round((height - cropHeight) * .5);
    }

    const canvas = createElement('canvas', { class: 'media-element', width: targetWidth, height: targetHeight });
    canvas.style.cssText = video.style.cssText;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, offsetX, offsetY, cropWidth, cropHeight, 0, 0, targetWidth, targetHeight);
    mediaContainer.setAttribute('data-timestamp', video.currentTime);
    video.replaceWith(canvas);
}

function showOriginalImage(target) {
    const images = target.querySelectorAll('img.image-animated:not([data-original-active])');
    if (!images.length) return;

    const hideOriginalImage = () => {
        target.removeEventListener('blur', hideOriginalImage);
        target.removeEventListener('pointerleave', hideOriginalImage);

        images.forEach(img => {
            if (!img.isConnected) return;

            if (img.hasAttribute('data-replaced-src')) {
                replaceImageElement(img, img.getAttribute('data-replaced-src'), {
                    saveReplacedSrc: false,
                    checkAttrAdded: '',
                    checkAttrRemoved: 'data-original-active data-original-loading'
                });

                img.removeAttribute('data-replaced-src');
                img.removeAttribute('data-original-active');
            }
        });
    };

    images.forEach(img => {
        if (!img.isConnected) return;

        const src = img.getAttribute('src');
        const originalSrc = src.includes('?') ? `${src}&original=true` : `${src}?original=true`;

        replaceImageElement(img, originalSrc, {
            saveReplacedSrc: true,
            checkAttrAdded: 'data-original-active',
            checkAttrRemoved: 'data-original-loading'
        });
    });

    target.addEventListener('blur', hideOriginalImage, { passive: true });
    target.addEventListener('pointerleave', hideOriginalImage, { passive: true });
}

function replaceImageElement(img, newUrl, options) {
    const { saveReplacedSrc, checkAttrAdded, checkAttrRemoved } = options;

    if (!img.isConnected) return;

    img.setAttribute('data-original-loading', newUrl);

    const loader = new Image();
    loader.onload = () => {
        if (!img.isConnected) return;
        if (img.getAttribute('data-original-loading') !== newUrl) return;

        if (saveReplacedSrc && !img.hasAttribute('data-replaced-src')) {
            img.setAttribute('data-replaced-src', img.src);
        }

        img.setAttribute('src', newUrl);

        if (checkAttrAdded) img.setAttribute(checkAttrAdded, 'true');
        if (checkAttrRemoved) {
            checkAttrRemoved.split(/\s+/).forEach(attr => img.removeAttribute(attr));
        }
    };

    loader.onerror = () => {
        if (img.getAttribute('data-original-loading') === newUrl) {
            img.removeAttribute('data-original-loading');
        }
    };

    loader.src = newUrl;
}

function startVideoPlayEvent(target, options = { fromFocus: false }) {
    const selector = '.media-container[data-src][data-poster][data-timestamp]:not(.focus-play):not(.focus-play-timer)';
    const container = target.matches(selector) ? target : target.querySelector(selector);
    if (!container) return;

    document.querySelectorAll('.media-container.focus-play-timer').forEach(v => v.classList.remove('focus-play-timer'));
    document.querySelectorAll('.media-container.focus-play').forEach(v => stopVideoPlayEvent({target: v.closest('.video-hover-play')}));

    container.classList.add('focus-play-timer');

    // Delay to avoid starting loading when it is not needed, for example the user simply moved the mouse over
    const isFirstPlay = container.getAttribute('data-timestamp') === '0';
    setTimeout(() => {
        if (!container.classList.contains('focus-play-timer')) return;

        playVideo(container, 'focus-play').catch(() => null);
    }, isFirstPlay ? 250 : 100);

    target.addEventListener('blur', stopVideoPlayEvent, { passive: true });
    target.addEventListener('pointerleave', stopVideoPlayEvent, { passive: true });
}

function stopVideoPlayEvent(e) {
    const selector = '.media-container.focus-play-timer';
    const container = e.target.matches(selector) ? e.target : e.target.querySelector(selector);
    if (container) {
        container.classList.remove('focus-play-timer');
        pauseVideo(container, 'focus-play');
    }
    e.target.removeEventListener('blur', stopVideoPlayEvent);
    e.target.removeEventListener('pointerleave', stopVideoPlayEvent);
}

function startLinkPreviewEvent(e, options) {
    if (!options) options = { fromFocus: false, target: null };
    const target = options.target || e.target.closest('a[href]');
    if (!target) return;

    const href = target.getAttribute('href');
    if (!href) return;

    const result = Controller.createLinkPreview(href);

    if (!result) {
        target.removeAttribute('data-link-preview');
        return;
    }

    const previewElement = createElement('div', { class: 'link-preview loading', inert: '' });
    previewElement.appendChild(Controller.genLoadingIndicator());
    let positionTarget = target.querySelector('.link-preview-position'), tempTarget = false;

    if (!positionTarget && target.classList.contains('link-with-favicon')) {
        positionTarget = createElement('span', { class: 'link-with-favicon-temp-target' }, 'W'); // W ~ 1.2em
        tempTarget = true;
    }

    const showPreview = element => {
        previewElement.classList.remove('loading');
        previewElement.textContent = '';
        previewElement.appendChild(element);
    };

    if (result instanceof Promise) {
        result.then(element => {
            if (!document.body.contains(previewElement) || !target.hasAttribute('lilpipe-showed')) return;
            showPreview(element);

            if (tempTarget) target.prepend(positionTarget);
            startLilpipeEvent(e, { fromFocus: options.fromFocus, type: 'link-preview', element: previewElement, delay: 0, positionTarget, target }); // update position
            if (tempTarget) positionTarget.remove();
        });
    } else {
        showPreview(result);
    }

    if (tempTarget) target.prepend(positionTarget);
    startLilpipeEvent(e, { fromFocus: options.fromFocus, type: 'link-preview', element: previewElement, delay: 0, positionTarget, target });
    if (tempTarget) positionTarget.remove();
}

const lilpipeGenerators = new WeakMap();
function assignDynamicLilpipe(element, callback) {
    element.setAttribute('lilpipe-text', '@dynamic');
    lilpipeGenerators.set(element, callback);
}
let prevLilpipeEventTime = 0, prevLilpipeTimer = null;
function startLilpipeEvent(e, options) {
    if (!options) options = { fromFocus: false, type: null, element: null, delay: null, positionTarget: null, target: null };
    const target = options.target || e.target.closest('[lilpipe-text]:not([lilpipe-showed]):not([lilpipe-showed-delay])');
    if (!target) return;

    if (prevLilpipeTimer !== null) clearTimeout(prevLilpipeTimer);
    prevLilpipeTimer = null;

    // Prepare tooltip
    const type = options.type || target.getAttribute('lilpipe-type') || 'default';
    const tooltip = createElement('div', { id: 'tooltip', class: `tooltip tooltip-${type}` });

    if (options.element && options.element instanceof HTMLElement) {
        tooltip.appendChild(options.element);
    } else {
        const html = target.getAttribute('lilpipe-text');
        if (html === '@dynamic') {
            const generator = lilpipeGenerators.get(target);
            if (!generator) return;

            const fragment = generator(target);
            if (!fragment) return;
            tooltip.appendChild(fragment);
        } else if (html) {
            const fragment = safeParseHTML(html);
            tooltip.appendChild(fragment);
        }
    }

    const positionTarget = options.positionTarget && options.positionTarget instanceof HTMLElement && target.contains(options.positionTarget) ? options.positionTarget : target;
    const render = () => {
        const animationDuration = document.getElementById('tooltip') ? 100 : 150;
        // Remove old tooltip
        document.getElementById('tooltip')?.remove();
        document.querySelectorAll('[lilpipe-showed],[lilpipe-showed-delay]')?.forEach(item => {item.removeAttribute('lilpipe-showed-delay'); item.removeAttribute('lilpipe-showed')});

        // Append new tooltip
        target.setAttribute('lilpipe-showed', '');
        const parent = target.closest('dialog') ?? document.body;
        parent.appendChild(tooltip);

        // Place new tooltip
        const tH = Math.ceil(tooltip.offsetHeight);
        const tW = Math.ceil(tooltip.offsetWidth);
        const wW = window.innerWidth;
        const wH = window.innerHeight;

        let rect = positionTarget.getBoundingClientRect();
        const style = window.getComputedStyle(positionTarget);

        if (style.display === 'inline') {
            const rects = positionTarget.getClientRects();
            if (rects.length > 1) {
                const cX = e.clientX;
                const cY = e.clientY;
                let minDistance = Infinity;
                let closestRect = rects[0];

                for (const r of rects) {
                    const centerX = r.left + r.width * .5;
                    const centerY = r.top + r.height * .5;
                    const distance = Math.pow(cX - centerX, 2) + Math.pow(cY - centerY, 2);

                    if (distance < minDistance) {
                        minDistance = distance;
                        closestRect = r;
                    }
                }
                rect = closestRect;
            }
        }

        const targetX = rect.left + rect.width * .5 - tW * .5;
        const targetY = rect.top - tH - 8;
        const isBelow = targetY < 0 && rect.top < wH - rect.bottom;
        const newX = targetX < 0 ? 0 : targetX + tW > wW ? wW - tW - 8 : targetX;
        const newY = isBelow ? rect.top + rect.height + 8 : targetY;
        const offsetX = targetX - newX;

        tooltip.style.cssText = `left: ${newX}px; top: ${newY}px;${offsetX === 0 ? '' : ` --offsetX: ${offsetX}px;`}`;
        if (isBelow) tooltip.classList.add('tooltip-below');

        // Animate new tooltip
        changeAnimationClass(tooltip, 'in');
        tooltip.style.setProperty('--duration', `${animationDuration}ms`);
        setTimeout(() => {
            if (document.body.contains(tooltip) && tooltip.getAttribute('data-animation') === 'in') {
                changeAnimationClass(tooltip);
                tooltip.style.setProperty('--duration', '');
            }
        }, animationDuration);
    };

    const delay = e.altKey || options.fromFocus ? 0 : typeof options.delay === 'number' ? options.delay : Number(target.getAttribute('lilpipe-delay') ?? 400);
    if (delay > 0 && Date.now() - prevLilpipeEventTime > 400) {
        target.setAttribute('lilpipe-showed-delay', '');
        prevLilpipeTimer = setTimeout(() => {
            prevLilpipeTimer = null;
            if (!document.body.contains(target) || !target.hasAttribute('lilpipe-showed-delay')) return;

            target.removeAttribute('lilpipe-showed-delay');
            render();
        }, delay);
    } else render();

    const onpointerleave = e => {
        if (prevLilpipeTimer !== null) clearTimeout(prevLilpipeTimer);
        else prevLilpipeEventTime = Date.now();

        target.removeEventListener('blur', onpointerleave);
        target.removeEventListener('pointerleave', onpointerleave);
        window.removeEventListener('scroll', onpointerleave);

        target.removeAttribute('lilpipe-showed');
        if (delay) target.removeAttribute('lilpipe-showed-delay');
        if (e.type === 'scroll') {
            tooltip.remove?.();
            return;
        }
        changeAnimationClass(tooltip, 'out');
        setTimeout(() => tooltip.remove?.(), 150);
    };

    if (options.fromFocus) target.addEventListener('blur', onpointerleave, { passive: true,  once: true, capture: true });
    else target.addEventListener('pointerleave', onpointerleave, { passive: true,  once: true });
    window.addEventListener('scroll', onpointerleave, { passive: true, once: true });
}

function dev_enable_devmode() {
    localStorage.setItem('civitai-lite-viewer--devmode', 'true');
}

// Start loading what will be needed for display before the body is ready
if (navigator.serviceWorker.controller !== null) Controller.preparePage(location.hash || '#home');

// =================================
// init not in defer and not at the end of the document,
// because this is the only way to make changes to the body BEFORE rendering,
// and avoid a language jump or crooked display

function init() {
    if (navigator.serviceWorker.controller === null) {
        console.log('"SW === null", probably a hard page reload, cache clearing and page reload is starting');
        if (sessionStorage.getItem('civitai-lite-viewer--cacheCleared') !== 'true') {
            performHardCleanup().then(() => location.reload()); // reload page (sw is critical)
            return;
        } else {
            console.error('Something went wrong, SW is not ready and the page has already been reloaded...');
            document.getElementById('app').textContent = 'Something went wrong...';
            notify('Something went wrong...', 'cross');
            return;
        }
    } else {
        if (sessionStorage.getItem('civitai-lite-viewer--cacheCleared')) {
            sessionStorage.removeItem('civitai-lite-viewer--cacheCleared');
            notify('Cache clear', 'check');
        }
    }

    // Theme config control
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', e => Controller.onThemeChanged(e.matches));
    Controller.onThemeChanged(mediaQuery.matches);

    Controller.appElement = document.getElementById('app');
    loadLanguagePack(SETTINGS.language);

    const initialHash = location.hash || '#home';

    // TEMP // TODO: normal solution
    if (initialHash.startsWith('#images') && initialHash.includes('image=')) document.getElementsByTagName('header')[0]?.classList.add('header-mini');

    Controller.navigate({ hash: initialHash, historyMode: 'replace' });
    Controller.onResize();

    if (!document.hidden) {
        tryClearCache();
        cacheClearTimer = setInterval(tryClearCache, 60000);
    }

    // Fix browser attempts to restore scrolling until an element is ready when navigating through history
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

    // rAF test (the browser seems to do this itself, but I need to check)
    // const rAFlist = {};
    // const rAFcreateCallback = (id, callback) => {
    //     return e => {
    //         if (rAFlist[id]) {
    //             console.log('skip (rAF)', id);
    //             return;
    //         }
    //         rAFlist[id] = requestAnimationFrame(() => {
    //             rAFlist[id] = null;
    //             callback();
    //         });
    //     };
    // };

    document.body.addEventListener('click', onBodyClick);
    document.body.addEventListener('pointerdown', onBodyPointerDown, { passive: true });
    document.body.addEventListener('focus', onBodyFocus, { capture: true, passive: true });
    document.body.addEventListener('pointerover', onBodyPointerOver, { passive: true });
    document.body.addEventListener('dragover', onDragover);
    document.body.addEventListener('drop', onDrop);
    document.body.addEventListener('dragenter', onDragenter);
    document.body.addEventListener('dragleave', onDragleave);
    document.addEventListener('load', onMediaElementLoaded, { capture: true, passive: true });
    document.addEventListener('canplay', onMediaElementLoaded, { capture: true, passive: true });
    document.addEventListener('error', onMediaElementLoaded, { capture: true, passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange, { passive: true });
    document.addEventListener('dragstart', onDragstart);
    document.addEventListener('scroll', onScroll, { passive: true });
    // document.addEventListener('scroll', rAFcreateCallback('scroll', onScroll), { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    // window.addEventListener('resize', rAFcreateCallback('resize', onResize), { passive: true });
    window.addEventListener('popstate', onPopState, { passive: true });
    document.getElementById('language-toggle')?.addEventListener('click', languageToggleClick, { passive: true });
    navigator.serviceWorker.addEventListener('message', onMessage);
}

(function waitForBody() {
    const bodyIsReady = () => {
        if (navigator.serviceWorker.controller) return init();

        // Wait for SW to start if not active (avoid clearing cache on first opening)
        Promise.race([
            new Promise(resolve => {
                navigator.serviceWorker.addEventListener('controllerchange', () => resolve(true), { once: true });
            }),
            new Promise(resolve => setTimeout(() => resolve(false), 400))
        ]).then(init);
    };
    if (document.body && document.getElementById('svg-symbols')) return bodyIsReady();
    new MutationObserver((_, obs) => {
        if (document.body && document.getElementById('svg-symbols')) {
            obs.disconnect();
            bodyIsReady();
        }
    }).observe(document.documentElement, { childList: true, subtree: true });
})();
