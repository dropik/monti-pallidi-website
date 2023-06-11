import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:go_router/go_router.dart';
import 'package:monti_pallidi_website/widgets/app_bar/navigation_button.dart';

class ActivitiesButton extends StatelessWidget {
  final GoRouterState state;
  final Function()? onNavigationClick;

  const ActivitiesButton({
    super.key,
    required this.state,
    this.onNavigationClick,
  });

  @override
  Widget build(BuildContext context) {
    return NavigationButton(
      isActive: state.location == '/activities',
      navigation: '/activities',
      onNavigationClick: onNavigationClick,
      child: Text(AppLocalizations.of(context).appbar_actions_activities),
    );
  }
}
