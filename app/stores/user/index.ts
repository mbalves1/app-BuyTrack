import { defineStore } from 'pinia';
import type { User, Session } from '@supabase/supabase-js';

export const useUserStore = defineStore('user', {
	state: () => ({
		user: null as User | null,
		session: null as Session | null,
	}),
	actions: {
		setUser(user: User | null) {
			this.user = user;
		},
		setSession(session: Session | null) {
			this.session = session;
		},
	},
});
