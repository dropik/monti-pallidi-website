import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';

import 'package:go_router/go_router.dart';

import 'package:monti_pallidi_website/widgets/app_bar/language_select.dart';
import 'package:monti_pallidi_website/widgets/app_bar/logo_group.dart';
import 'package:monti_pallidi_website/widgets/app_bar/navigation_button.dart';
import 'package:monti_pallidi_website/utils.dart';

class WebsiteAppBar extends StatelessWidget implements PreferredSizeWidget {
  final GoRouterState state;
  final bool isMobile;

  const WebsiteAppBar({
    super.key,
    required this.state,
    this.isMobile = false,
  });

  @override
  Size get preferredSize => Size.fromHeight(!isMobile ? 137 : 93);

  @override
  Widget build(BuildContext context) {
    return AppBar(
      backgroundColor: Colors.transparent,
      leading: LogoGroup(
        isMobile: isMobile,
      ),
      leadingWidth: 400,
      toolbarHeight: preferredSize.height,
      actions: [
        if (!isMobile) ...[
          TextButton(
            onPressed: () {
              goToMain(AppLocalizations.of(context).locale);
            },
            style: TextButton.styleFrom(
              fixedSize: const Size.fromHeight(40),
              padding: const EdgeInsets.symmetric(horizontal: 24),
            ),
            child: Text(AppLocalizations.of(context).appbar_actions_home),
          ),
          const SizedBox(width: 16),
          NavigationButton(
            isActive: state.location == '/rifugio',
            navigation: '/rifugio',
            child: Text(AppLocalizations.of(context).appbar_actions_rifugio),
          ),
          const SizedBox(width: 16),
          NavigationButton(
            isActive: state.location == '/activities',
            navigation: '/activities',
            child: Text(AppLocalizations.of(context).appbar_actions_activities),
          ),
          const SizedBox(width: 16),
          NavigationButton(
            isActive: state.location == '/contactus',
            navigation: '/contactus',
            child: Text(AppLocalizations.of(context).appbar_actions_contacts),
          ),
          const SizedBox(width: 16),
          const LanguageSelect(),
          const SizedBox(width: 32),
          FilledButton(
            onPressed: () {
              goToIperbooking(AppLocalizations.of(context).locale);
            },
            style: FilledButton.styleFrom(
              fixedSize: const Size.fromHeight(40),
              padding: const EdgeInsets.only(left: 16, right: 24),
            ),
            child: Row(
              children: [
                const Icon(Icons.bookmark_outline),
                const SizedBox(width: 12),
                Text(AppLocalizations.of(context).appbar_actions_book),
              ],
            ),
          ),
          const SizedBox(width: 64),
        ] else ...[
          IconButton(
            onPressed: () {},
            icon: const Icon(Icons.menu_outlined),
          ),
          const SizedBox(width: 16),
        ]
      ],
    );
  }
}
