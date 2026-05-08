const dashboardRouter = [
  {
    path: 'users',
    name: 'UserView',
    component: () => import('@/pages/dashboard/users-page/UserView.vue'),
    meta: {
      roles: ['DIRECTOR']
    }
  },

  {
    path: 'organizations',
    name: 'OrganizationView',
    component: () =>
      import('@/pages/dashboard/organizations-page/OrganizationView.vue'),
    meta: {
      roles: ['ADMIN']
    }
  },

  {
    path: 'organizations/users',
    name: 'OrganizationUsersView',
    component: () =>
      import(
        '@/pages/dashboard/organizations-users-page/OrganizationUsersView.vue'
      ),
    meta: {
      roles: ['ADMIN']
    }
  },

  {
    path: 'templates',
    name: 'TemplatesView',
    component: () =>
      import('@/pages/dashboard/director-templates-page/TemplatesView.vue'),
    meta: {
      roles: ['OPERATOR', 'DIRECTOR']
    }
  },

  {
    path: 'contracts',
    name: 'ContractsView',
    component: () =>
      import('@/pages/dashboard/contracts-page/ContractsView.vue'),
    meta: {
      roles: ['OPERATOR', 'DIRECTOR']
    }
  },

  {
    path: 'downloads',
    name: 'DownloadsView',
    component: () =>
      import('@pages/dashboard/downloads-page/DownloadsView.vue'),
    meta: {
      roles: ['OPERATOR', 'DIRECTOR']
    }
  },
  {
    path: 'organization/contracts',
    name: 'OrganizationContracts',
    component: () =>
      import(
        '@pages/dashboard/organization-contracts-page/OrganizationContractsView.vue'
      ),
    meta: {
      roles: ['ADMIN']
    }
  }
]

export default dashboardRouter
