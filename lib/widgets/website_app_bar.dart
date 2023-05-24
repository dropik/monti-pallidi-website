import 'package:flutter/material.dart';

import 'package:flutter_gen/gen_l10n/app_localizations.dart';

import 'package:monti_pallidi_website/widgets/dark_outlined_button.dart';
import 'package:monti_pallidi_website/widgets/dark_text_button.dart';
import 'package:monti_pallidi_website/widgets/language_select.dart';
import 'package:monti_pallidi_website/widgets/logo_group.dart';

class WebsiteAppBar extends StatelessWidget implements PreferredSizeWidget {
  const WebsiteAppBar({
    super.key,
  });

  @override
  Size get preferredSize => const Size.fromHeight(250);

  @override
  Widget build(BuildContext context) {
    return AppBar(
      backgroundColor: Colors.transparent,
      leading: const LogoGroup(),
      leadingWidth: 500,
      toolbarHeight: 250,
      actions: [
        DarkOutlinedButton(
          onPressed: () {},
          child: Text(AppLocalizations.of(context).appbar_actions_home),
        ),
        const SizedBox(width: 32),
        DarkTextButton(
          onPressed: () {},
          child: Text(AppLocalizations.of(context).appbar_actions_rifugio),
        ),
        const SizedBox(width: 32),
        DarkTextButton(
          onPressed: () {},
          child: Text(AppLocalizations.of(context).appbar_actions_activities),
        ),
        const SizedBox(width: 32),
        DarkTextButton(
          onPressed: () {},
          child: Text(AppLocalizations.of(context).appbar_actions_contacts),
        ),
        const SizedBox(width: 32),
        const LanguageSelect(),
        const SizedBox(width: 64),
      ],
    );
  }
}
