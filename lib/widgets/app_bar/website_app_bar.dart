import 'package:flutter/material.dart';

import 'package:go_router/go_router.dart';

import 'package:monti_pallidi_website/widgets/app_bar/activities_button.dart';
import 'package:monti_pallidi_website/widgets/app_bar/book_now_button.dart';
import 'package:monti_pallidi_website/widgets/app_bar/contact_us_button.dart';
import 'package:monti_pallidi_website/widgets/app_bar/home_button.dart';
import 'package:monti_pallidi_website/widgets/app_bar/language_select.dart';
import 'package:monti_pallidi_website/widgets/app_bar/logo_group.dart';
import 'package:monti_pallidi_website/widgets/app_bar/rifugio_button.dart';

class WebsiteAppBar extends StatelessWidget implements PreferredSizeWidget {
  final GoRouterState state;
  final bool isMobile;
  final bool isMobileOpen;
  final Function() onMobileToggle;

  const WebsiteAppBar({
    super.key,
    required this.state,
    required this.isMobileOpen,
    required this.onMobileToggle,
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
      surfaceTintColor: isMobileOpen ? Colors.transparent : null,
      actions: [
        if (!isMobile) ...[
          const HomeButton(),
          const SizedBox(width: 16),
          RifugioButton(state: state),
          const SizedBox(width: 16),
          ActivitiesButton(state: state),
          const SizedBox(width: 16),
          ContactUsButton(state: state),
          const SizedBox(width: 16),
          const LanguageSelect(),
          const SizedBox(width: 32),
          const BookNowButton(),
          const SizedBox(width: 64),
        ] else ...[
          IconButton(
            onPressed: onMobileToggle,
            icon: isMobileOpen
                ? const Icon(Icons.close_outlined)
                : const Icon(Icons.menu_outlined),
          ),
          const SizedBox(width: 16),
        ]
      ],
    );
  }
}
