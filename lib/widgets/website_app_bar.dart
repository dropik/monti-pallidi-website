import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:go_router/go_router.dart';
import 'package:monti_pallidi_website/widgets/language_select.dart';
import 'package:monti_pallidi_website/widgets/logo_group.dart';
import 'package:monti_pallidi_website/widgets/utils.dart';

class WebsiteAppBar extends StatelessWidget implements PreferredSizeWidget {
  const WebsiteAppBar({
    super.key,
  });

  @override
  Size get preferredSize => const Size.fromHeight(137);

  @override
  Widget build(BuildContext context) {
    return AppBar(
      backgroundColor: Colors.transparent,
      leading: const LogoGroup(),
      leadingWidth: 400,
      toolbarHeight: 250,
      actions: [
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
        OutlinedButton(
          onPressed: () {
            context.go('/rifugio');
          },
          style: OutlinedButton.styleFrom(fixedSize: const Size.fromHeight(40)),
          child: Text(AppLocalizations.of(context).appbar_actions_rifugio),
        ),
        const SizedBox(width: 16),
        TextButton(
          onPressed: () {
            context.go('/activities');
          },
          style: TextButton.styleFrom(
            fixedSize: const Size.fromHeight(40),
            padding: const EdgeInsets.symmetric(horizontal: 24),
          ),
          child: Text(AppLocalizations.of(context).appbar_actions_activities),
        ),
        const SizedBox(width: 16),
        TextButton(
          onPressed: () {
            context.go('/contactus');
          },
          style: TextButton.styleFrom(
            fixedSize: const Size.fromHeight(40),
            padding: const EdgeInsets.symmetric(horizontal: 24),
          ),
          child: Text(AppLocalizations.of(context).appbar_actions_contacts),
        ),
        const SizedBox(width: 16),
        const LanguageSelect(),
        const SizedBox(width: 32),
        FilledButton(
          onPressed: () {},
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
      ],
    );
  }
}
