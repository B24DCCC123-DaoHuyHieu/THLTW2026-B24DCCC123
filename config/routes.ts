
export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/bangsolieu',
		name: 'Bảng Số Liệu',
		component: './Bangsolieu',
	},
	{
		path: '/thuchanh',
		name: 'Bài 1- Trò chơi',
		component: './thuchanh',
	},
	{
		path: '/thuchanh1',
		name: 'Bài 2- QUản lí học tập',
		component: './thuchanh1',
	},
	{
		path: '/oantuti',
		name: 'Oản tù tì',
		component: './oantuti',
	},
	{
		path: '/hethongquanli',
		icon: 'OrderedListOutlined',
		name: 'Hệ thống quản lý',
		component: './hethongquanli',
	},
	{
		path: '/quanli',
		icon: 'OrderedListOutlined',
		name: 'Quản lí văn bằng',
		component: './quanli',
	},
	{
		path: '/caulacbo',
		icon: 'OrderedListOutlined',
		name: 'Quản lí câu lạc bộ',
		component: './caulacbo',
	},
	{
		path: '/dulich',
		icon: 'OrderedListOutlined',
		name: 'Kế Hoạch Du Lịch',
		component: './dulich',
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},
	

	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
