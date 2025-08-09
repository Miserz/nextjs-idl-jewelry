export const APP_URL = process.env.APP_URL as string

export const PUBLIC_URL = {
	root: (url = '') => `${url ? url : ''}`,

	home: () => PUBLIC_URL.root('/'),
	account: (url = '') => PUBLIC_URL.root(`/account${url ? url : ''}`),
	auth: () => PUBLIC_URL.root('/auth'),
	catalog: (query = '') => PUBLIC_URL.root(`/catalog${query}`),
	product: (id = '') => PUBLIC_URL.root(`/product/${id}`),
	about: () => PUBLIC_URL.root('/about'),
	cart: () => PUBLIC_URL.root('/cart'),

	favorites: () => PUBLIC_URL.account('/favorites'),

	privacy_policy: () => PUBLIC_URL.root('/privacy-policy'),
	terms_of_service: () => PUBLIC_URL.root('/terms-of-service'),
	contact: () => PUBLIC_URL.root('/contact')
}

export const DASHBOARD_URL = {
	root: (url = '') => `/dashboard${url ? url : ''}`,

	home: () => DASHBOARD_URL.root(),

	products: () => DASHBOARD_URL.root('/products'),
	productCreate: () => DASHBOARD_URL.root('/products/create'),
	productEdit: (id = '') => DASHBOARD_URL.root(`/products/${id}`),

	categories: () => DASHBOARD_URL.root('/categories'),
	categoryCreate: () => DASHBOARD_URL.root('/categories/create'),
	categoryEdit: (id = '') => DASHBOARD_URL.root(`/categories/${id}`),

	materials: () => DASHBOARD_URL.root('/materials'),
	materialCreate: () => DASHBOARD_URL.root('/materials/create'),
	materialEdit: (id = '') => DASHBOARD_URL.root(`/materials/${id}`),

	orders: () => DASHBOARD_URL.root('/orders'),

	users: () => DASHBOARD_URL.root('/users'),

	banners: () => DASHBOARD_URL.root('/banners'),
	bannerCreate: () => DASHBOARD_URL.root('/banners/create'),
	bannerEdit: (id = '') => DASHBOARD_URL.root(`/banners/${id}`),

	stories: () => DASHBOARD_URL.root('/stories'),
	storyCreate: () => DASHBOARD_URL.root('/stories/create'),
	storyEdit: (id = '') => DASHBOARD_URL.root(`/stories/${id}`),

	promotions: () => DASHBOARD_URL.root('/promotions'),
	promotionCreate: () => DASHBOARD_URL.root('/promotions/create'),
	promotionEdit: (id = '') => DASHBOARD_URL.root(`/promotions/${id}`),

	contacts: () => DASHBOARD_URL.root('/contacts'),

	settings: () => DASHBOARD_URL.root('/settings')
}
