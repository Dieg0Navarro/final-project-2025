// in frontend/src/components/RightSidebar.tsx
import { BellIcon } from '@heroicons/react/24/outline';

export default function RightSidebar() {
  const notifications = [
    { title: 'IK123 New', time: 'Just now' },
    { title: 'IK115 Update', time: '59 minutes ago' },
    { title: 'IK100 Closed', time: '12 hours ago' },
  ];

  const contacts = [
    { name: 'Natali Craig' },
    { name: 'Drew Cone' },
    { name: 'Andi Lane' },
    { name: 'Koray Okumus' },
    { name: 'Kate Morrison' },
    { name: 'Melody Macy' },
  ];

  return (
    <aside className="sidebar-background right-sidebar-background w-80 p-6 hidden lg:block">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-primary-text">Notifications</h3>
        <BellIcon className="h-6 w-6 text-secondary-text" />
      </div>
      <ul className="mt-4 space-y-3">
        {notifications.map(item => (
          <li key={item.title} className="text-sm">
            <p className="text-primary-text">{item.title}</p>
            <p className="text-secondary-text text-xs">{item.time}</p>
          </li>
        ))}
      </ul>
      
      <div className="mt-8 border-t border-border pt-6">
        <h3 className="font-semibold text-primary-text">Contacts</h3>
        <ul className="mt-4 space-y-4">
          {contacts.map(contact => (
            <li key={contact.name} className="flex items-center text-sm group cursor-pointer">
              {/* Added a proper avatar placeholder */}
              <div className="h-8 w-8 rounded-full bg-card flex items-center justify-center mr-3 group-hover:ring-2 group-hover:ring-accent-blue transition-all">
                <span className="text-xs font-bold text-secondary-text">{contact.name.split(' ').map(n=>n[0]).join('')}</span>
              </div>
              <p className="text-primary-text group-hover:text-accent-blue transition-colors">{contact.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}