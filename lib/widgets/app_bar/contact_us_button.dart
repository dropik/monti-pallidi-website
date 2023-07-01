import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:go_router/go_router.dart';
import 'package:monti_pallidi_website/widgets/app_bar/navigation_button.dart';

class ContactUsButton extends StatelessWidget {
  final GoRouterState state;
  final Function()? onNavigationClick;
  final bool isDark;

  const ContactUsButton({
    super.key,
    required this.state,
    this.onNavigationClick,
    this.isDark = false,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final textStyle = theme.textTheme.labelLarge!.copyWith(
      color: isDark ? theme.colorScheme.onPrimary : theme.colorScheme.primary,
    );

    return NavigationButton(
      isActive: state.location == '/contactus',
      navigation: '/contactus',
      onNavigationClick: onNavigationClick,
      child: AnimatedDefaultTextStyle(
        duration: const Duration(milliseconds: 200),
        curve: Curves.easeInOut,
        style: textStyle,
        child: Text(AppLocalizations.of(context).appbar_actions_contacts),
      ),
    );
  }
}
