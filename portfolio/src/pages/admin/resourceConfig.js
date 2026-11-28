export const resourceConfig = {
  projects: {
    title: 'Projects',
    singular: 'Project',
    description: 'Add, update, and remove the projects displayed in your portfolio.',
    fields: [
      { name: 'title', label: 'Project title', required: true },
      { name: 'completion', label: 'Completion date', type: 'date', required: true },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'image', label: 'Image path or URL', required: true, placeholder: '/logo.png or https://...' },
    ],
  },
  services: {
    title: 'Services',
    singular: 'Service',
    description: 'Manage the services shown on your portfolio website.',
    fields: [
      { name: 'title', label: 'Service title', required: true },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
    ],
  },
  references: {
    title: 'References',
    singular: 'Reference',
    description: 'Manage testimonials and professional references.',
    fields: [
      { name: 'name', label: 'Name', required: true },
      { name: 'testimonial', label: 'Testimonial', type: 'textarea', required: true },
      { name: 'position', label: 'Position', required: true },
      { name: 'company', label: 'Company', required: true },
    ],
  },
  users: {
    title: 'Users',
    singular: 'User',
    description: 'Manage user records stored in the portfolio database.',
    fields: [
      { name: 'firstname', label: 'First name', required: true },
      { name: 'lastname', label: 'Last name', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'password', label: 'Password', type: 'password', required: true, help: 'Required when creating a user. Leave blank when editing to keep the current value.' },
    ],
  },
};

export const resourceLinks = [
  { key: 'projects', label: 'Projects', path: '/admin/projects', icon: '▣' },
  { key: 'services', label: 'Services', path: '/admin/services', icon: '◇' },
  { key: 'references', label: 'References', path: '/admin/references', icon: '❝' },
  { key: 'users', label: 'Users', path: '/admin/users', icon: '♙' },
];
