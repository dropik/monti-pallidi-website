import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:monti_pallidi_website/utils.dart';

class HomeButton extends StatelessWidget {
  final bool isDark;

  const HomeButton({
    super.key,
    this.isDark = false,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final textStyle = theme.textTheme.labelLarge!.copyWith(
      color: isDark ? theme.colorScheme.onPrimary : theme.colorScheme.primary,
    );

    return TextButton(
      onPressed: () {
        goToMain(AppLocalizations.of(context).locale);
      },
      style: TextButton.styleFrom(
        fixedSize: const Size.fromHeight(40),
        padding: const EdgeInsets.symmetric(horizontal: 24),
      ),
      child: AnimatedDefaultTextStyle(
        duration: const Duration(milliseconds: 200),
        curve: Curves.easeInOut,
        style: textStyle,
        child: Text(AppLocalizations.of(context).appbar_actions_home),
      ),
    );
  }
}
